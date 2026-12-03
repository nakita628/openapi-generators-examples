import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  AccountBalancesResponseSchema,
  ProblemDetailsSchema,
  ValidationProblemSchema,
  GatewayProblemSchema,
  UnauthorisedResponse,
  TooManyRequestsResponse,
  InternalErrorResponse,
} from '../components'

export const accountBalancesHandler = new Hono().get(
  '/account-balances',
  describeRoute({
    tags: ['AccountData'],
    operationId: 'getAccountBalances',
    summary: 'Get the balance of each general ledger account as at a given date',
    description:
      'Retrieves account balances as at `date`, optionally including balances for one or\nmore prior comparison periods, and optionally filtered by account class, type,\naccount IDs, system account code, or tracking item.\n\n### Filtering\n\n- Filter by `class`, `type`, `accountIds`, and/or `systemAccountCodes`. These can be\n  combined freely — when more than one is supplied, the server returns only accounts\n  that match **all** of the supplied filters (an intersection, not a union).\n- `type` values are matched case-sensitively, so use uppercase (for example `BANK`). Inventory\n  asset accounts are reported as, and can only be filtered by, `INVENTORY`; filtering by\n  their underlying account type does not match them.\n- `trackingItemIds` and `unassignedToTrackingCategoryIds` can be used independently of\n  the filters above to further narrow which accounts are returned.\n\n### Comparison periods\n\n- Supplying `comparisonPeriodCount` together with `comparisonPeriodSize` returns\n  additional balances at prior points in time, in addition to the balance at `date`.\n- The n-th comparison date is `date` shifted back n times `comparisonPeriodSize`. For `MONTH`,\n  `QUARTER`, and `YEAR` sizes, a `date` that falls on the last day of its month keeps landing\n  on the last day of the shifted month (so comparisons across February behave correctly).\n- `comparisonPeriodCount` and `comparisonPeriodSize` must be supplied together.\n\n### Bank accounts\n\nBank account data is only available to users with bank account view permission for the\norganisation.\n\n- If the request would include bank accounts and the user lacks this permission, it is\n  rejected with `403 Forbidden`. A request is treated as including bank accounts when it\n  has no account filters, filters by all five `class` values and nothing else, includes\n  `BANK` in `type`, or lists a bank account in `accountIds`.\n- For other requests (for example `class=ASSET`), bank accounts are silently excluded from\n  the response for users without this permission, instead of the request being rejected.\n\n### Results\n\nOnly accounts with a non-zero balance at a given date are returned; accounts and comparison\ndates with a net-zero balance are omitted, so the response can be empty.\n\n### Pagination\n\nThis endpoint does not paginate — all matching account balances are returned in a single\nresponse.\n',
    responses: {
      '200': {
        description: 'Success - returns account balances as at `date`.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccountBalancesResponseSchema)),
            example: {
              accountBalances: [
                {
                  accountId: '88ed287a-d039-4dca-b3e9-b5f7b125e39b',
                  date: '2024-12-31',
                  balance: { value: 5230, type: 'DEBIT' },
                  signedBalance: 5230,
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
          '**Bad Request** - The request failed validation. The body is a `ValidationProblem` with a\n`fieldValidationErrors` array.\n\nCommon causes:\n- A required parameter (`accountingBasis`, `date`) is missing, or a value is not a valid date or enum value\n- `comparisonPeriodCount` supplied without `comparisonPeriodSize` (or vice versa)\n- `comparisonPeriodCount` outside the 1-100 range\n- More than 50 `accountIds` specified\n- An empty value in `type` or `systemAccountCodes`\n- The organisation is not active\n',
        content: {
          'application/problem+json': {
            schema: resolver(Schema.toStandardSchemaV1(ValidationProblemSchema)),
            examples: {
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
          "**Forbidden** - Returned by the gateway when `Xero-Tenant-Id` is missing, or the token is not authorised for that organisation (a `GatewayProblem` body).\n\nThe service also returns `403` with no response body when the user's role does not allow reading account balances, or when the request would include bank accounts and the user lacks bank account view permission (see Bank accounts above).\n",
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GatewayProblemSchema)),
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
            schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            example: { title: 'Not found', status: 404, detail: 'Account not found.' },
          },
        },
      },
      '429': TooManyRequestsResponse,
      '500': InternalErrorResponse,
    },
    security: [{ OAuth2: ['accountdata.balances.read'] }],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        accountingBasis: Schema.Literals(['ACCRUAL', 'CASH']),
        date: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        comparisonPeriodCount: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
        ),
        comparisonPeriodSize: Schema.optionalKey(
          Schema.Literals(['DAY', 'WEEK', 'MONTH', 'QUARTER', 'YEAR']),
        ),
        accountIds: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isMaxLength(50)),
            ),
          ),
        ),
        class: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.Literals(['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE'])),
            ),
          ),
        ),
        type: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        systemAccountCodes: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        trackingItemIds: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
          ),
        ),
        unassignedToTrackingCategoryIds: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
          ),
        ),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'xero-tenant-id': Schema.String.check(Schema.isUUID()) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
