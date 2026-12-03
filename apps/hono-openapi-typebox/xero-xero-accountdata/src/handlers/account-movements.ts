import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ProblemDetailsSchema,
  AccountMovementsResponseSchema,
  ValidationProblemSchema,
  GatewayProblemSchema,
  UnauthorisedResponse,
  TooManyRequestsResponse,
  InternalErrorResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const accountMovementsHandler = new Hono().get(
  '/account-movements',
  describeRoute({
    tags: ['AccountData'],
    operationId: 'getAccountMovements',
    summary: 'Get the net movement of each general ledger account over a date range',
    description:
      'Retrieves account movements between `startDate` and `endDate`, optionally\nincluding movements for one or more prior comparison periods of the same length,\nand optionally filtered by account class, type, account IDs, system account code,\nor tracking item.\n\n### Filtering\n\n- Filter by `class`, `type`, `accountIds`, and/or `systemAccountCodes`. These can be\n  combined freely — when more than one is supplied, the server returns only accounts\n  that match **all** of the supplied filters (an intersection, not a union).\n- `type` values are matched case-sensitively, so use uppercase (for example `BANK`). Inventory\n  asset accounts are reported as, and can only be filtered by, `INVENTORY`; filtering by\n  their underlying account type does not match them.\n- `trackingItemIds` and `unassignedToTrackingCategoryIds` can be used independently of\n  the filters above to further narrow which accounts are returned.\n\n### Comparison periods\n\n- Supplying `comparisonPeriodCount` together with `comparisonPeriodSize` returns\n  additional movements for prior date ranges of the same length, in addition to the\n  movement between `startDate` and `endDate`.\n- Each comparison range is calculated by moving the primary range back by\n  `comparisonPeriodSize`, `comparisonPeriodCount` times. For `MONTH`, `QUARTER`, and\n  `YEAR` sizes, range boundaries that fall on the last day of a month keep landing on\n  the last day of the shifted month.\n- `comparisonPeriodCount` and `comparisonPeriodSize` must be supplied together.\n- The primary range and every comparison range must not overlap each other. A request\n  whose periods would overlap is rejected with `400 Bad Request`. Ranges that share a single boundary day count as\n  overlapping, which month-end adjustment can cause when shifting by `MONTH`, `QUARTER`, or\n  `YEAR`.\n\n### Bank accounts\n\nBank account data is only available to users with bank account view permission for the\norganisation.\n\n- If the request would include bank accounts and the user lacks this permission, it is\n  rejected with `403 Forbidden`. A request is treated as including bank accounts when it\n  has no account filters, filters by all five `class` values and nothing else, includes\n  `BANK` in `type`, or lists a bank account in `accountIds`.\n- For other requests (for example `class=ASSET`), bank accounts are silently excluded from\n  the response for users without this permission, instead of the request being rejected.\n\n### Pagination\n\nThis endpoint does not paginate — the full set of matching account movements is\nreturned in a single response.\n\n### Results\n\nOnly combinations of account and date range with non-zero movement are returned; comparison\nranges are not zero-filled. The response is a flat list with no guaranteed ordering.\n',
    responses: {
      '200': {
        description: 'Success - returns account movements for the requested range(s).',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AccountMovementsResponseSchema)),
            example: {
              accountMovements: [
                {
                  accountId: '88ed287a-d039-4dca-b3e9-b5f7b125e39b',
                  dateRange: { startDate: '2024-01-01', endDate: '2024-12-31' },
                  debits: 1200,
                  credits: 300,
                  movement: { value: 900, type: 'DEBIT' },
                  signedMovement: 900,
                  taxDebits: 120,
                  taxCredits: 30,
                  signedTaxMovement: 90,
                  account: {
                    code: '630',
                    name: 'Inventory',
                    class: 'ASSET',
                    type: 'INVENTORY',
                    status: 'ACTIVE',
                    systemAccountCode: 'NONE',
                  },
                },
              ],
            },
          },
        },
      },
      '400': {
        description:
          '**Bad Request** - The request failed validation. The body is a `ValidationProblem` with a\n`fieldValidationErrors` array.\n\nCommon causes:\n- A required parameter (`accountingBasis`, `startDate`, `endDate`) is missing, or a value is not a valid date or enum value\n- `comparisonPeriodCount` supplied without `comparisonPeriodSize` (or vice versa)\n- `comparisonPeriodCount` outside the 1-100 range\n- The primary range and one or more comparison ranges overlap\n- `startDate` after `endDate`\n- More than 50 `accountIds` specified\n- An empty value in `type` or `systemAccountCodes`\n- The organisation is not active\n',
        content: {
          'application/problem+json': {
            schema: resolver(toStandardSchemaV1(ValidationProblemSchema)),
            examples: {
              overlappingPeriods: {
                summary: 'Overlapping comparison periods',
                value: {
                  fieldValidationErrors: [
                    {
                      fieldName: '',
                      detail:
                        "The requested comparison periods overlap. Adjust the date range, 'comparisonPeriodSize', or 'comparisonPeriodCount' so the periods do not overlap.",
                    },
                  ],
                  title: 'Invalid Request',
                  status: 400,
                  detail:
                    "Validation errors:\r\nThe requested comparison periods overlap. Adjust the date range, 'comparisonPeriodSize', or 'comparisonPeriodCount' so the periods do not overlap.\r\n",
                },
              },
              missingPair: {
                summary: 'comparisonPeriodCount without comparisonPeriodSize',
                value: {
                  fieldValidationErrors: [
                    {
                      fieldName: '',
                      detail:
                        "'comparisonPeriodCount' and 'comparisonPeriodSize' must be provided together.",
                    },
                  ],
                  title: 'Invalid Request',
                  status: 400,
                  detail:
                    "Validation errors:\r\n'comparisonPeriodCount' and 'comparisonPeriodSize' must be provided together.\r\n",
                },
              },
            },
          },
        },
      },
      '401': UnauthorisedResponse,
      '403': {
        description:
          "**Forbidden** - Returned by the gateway when `Xero-Tenant-Id` is missing, or the token is not authorised for that organisation (a `GatewayProblem` body).\n\nThe service also returns `403` with no response body when the user's role does not allow reading account movements, or when the request would include bank accounts and the user lacks bank account view permission (see Bank accounts above).\n",
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(GatewayProblemSchema)),
            example: {
              Type: null,
              Title: 'Forbidden',
              Status: 403,
              Detail: 'AuthenticationUnsuccessful',
              Instance: '07b4c7cd-b60d-4d8b-bd03-96a1244d1d3d',
              Extensions: {},
            },
          },
        },
      },
      '404': {
        description:
          '**Not Found** - One or more requested `accountIds` or `systemAccountCodes` do not exist for this organisation, or the organisation was not found.\n',
        content: {
          'application/problem+json': {
            schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            example: { title: 'Not found', status: 404, detail: 'Account not found.' },
          },
        },
      },
      '429': TooManyRequestsResponse,
      '500': InternalErrorResponse,
    },
    security: [{ OAuth2: ['accountdata.movements.read'] }],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        accountingBasis: Type.Union([Type.Literal('ACCRUAL'), Type.Literal('CASH')]),
        startDate: Type.String({ format: 'date' }),
        endDate: Type.String({ format: 'date' }),
        comparisonPeriodCount: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        comparisonPeriodSize: Type.Optional(
          Type.Union([
            Type.Literal('DAY'),
            Type.Literal('WEEK'),
            Type.Literal('MONTH'),
            Type.Literal('QUARTER'),
            Type.Literal('YEAR'),
          ]),
        ),
        accountIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }), { maxItems: 50 })),
        class: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('ASSET'),
              Type.Literal('LIABILITY'),
              Type.Literal('EQUITY'),
              Type.Literal('REVENUE'),
              Type.Literal('EXPENSE'),
            ]),
          ),
        ),
        type: Type.Optional(Type.Array(Type.String())),
        systemAccountCodes: Type.Optional(Type.Array(Type.String())),
        trackingItemIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
        unassignedToTrackingCategoryIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String({ format: 'uuid' }) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
