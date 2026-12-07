import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ProblemDetailsSchema,
  AccountMovementsResponseSchema,
  ValidationProblemSchema,
  GatewayProblemSchema,
  UnauthorisedResponse,
  TooManyRequestsResponse,
  InternalErrorResponse,
} from '../components'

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
            schema: resolver(AccountMovementsResponseSchema),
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
            schema: resolver(ValidationProblemSchema),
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
            schema: resolver(GatewayProblemSchema),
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
            schema: resolver(ProblemDetailsSchema),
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
    v.object({
      accountingBasis: v.picklist(['ACCRUAL', 'CASH']),
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      endDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      comparisonPeriodCount: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      comparisonPeriodSize: v.optional(v.picklist(['DAY', 'WEEK', 'MONTH', 'QUARTER', 'YEAR'])),
      accountIds: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ type: 'array', items: { type: 'string', format: 'uuid' }, maxItems: 50 }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.maxLength(50),
        ),
      ),
      class: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({
            type: 'array',
            items: { type: 'string', enum: ['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE'] },
          }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE'])),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ type: 'array', items: { type: 'string' } }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      systemAccountCodes: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ type: 'array', items: { type: 'string' } }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      trackingItemIds: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ type: 'array', items: { type: 'string', format: 'uuid' } }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      ),
      unassignedToTrackingCategoryIds: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ type: 'array', items: { type: 'string', format: 'uuid' } }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      ),
    }),
  ),
  validator(
    'header',
    v.object({
      'xero-tenant-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
