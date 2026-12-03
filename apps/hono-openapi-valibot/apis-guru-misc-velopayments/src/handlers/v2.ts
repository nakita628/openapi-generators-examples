import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CreateFundingAccountRequestV2Schema,
  ErrorResponseSchema,
  FundingAccountResponseV2Schema,
  FundingAccountTypeV2Schema,
  FundingRequestV2Schema,
  InviteUserRequestSchema,
  ListFundingAccountsResponseV2Schema,
  ListSourceAccountResponseV2Schema,
  PagedUserResponseSchema,
  PasswordRequestSchema,
  PayeeTypeSchema,
  PayeeUserSelfUpdateRequestSchema,
  PayorV2Schema,
  RegisterSmsRequestSchema,
  ResendTokenRequestSchema,
  RoleUpdateRequestSchema,
  SelfMFATypeUnregisterRequestSchema,
  SelfUpdatePasswordRequestSchema,
  SourceAccountResponseV2Schema,
  SupportedCountriesResponseV2Schema,
  SupportedCurrencyResponseV2Schema,
  TransferRequestV2Schema,
  UnregisterMFARequestSchema,
  UserDetailsUpdateRequestSchema,
  UserResponseSchema,
  UserStatusSchema,
  UserTypeSchema,
  ValidatePasswordResponseSchema,
  InlineResponse400Schema,
  InlineResponse401Schema,
  InlineResponse403Schema,
  InlineResponse404Schema,
  InlineResponse409Schema,
  InlineResponse412Schema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/currencies',
    describeRoute({
      description: 'List the supported currencies.',
      operationId: 'listSupportedCurrenciesV2',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SupportedCurrencyResponseV2Schema) } },
          description: 'List Supported Currencies',
        },
      },
      security: [],
      summary: 'List Supported Currencies',
      tags: ['Currencies'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/fundingAccounts',
    describeRoute({
      description: 'Get the funding accounts.',
      operationId: 'getFundingAccountsV2',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ListFundingAccountsResponseV2Schema) },
          },
          description: 'Get Funding Accounts Response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
      },
      summary: 'Get Funding Accounts',
      tags: ['Funding'],
    }),
    validator(
      'query',
      v.object({
        payorId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        name: v.optional(v.string()),
        country: v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
        currency: v.optional(v.pipe(v.string(), v.metadata({ examples: ['USD'] }))),
        type: v.optional(FundingAccountTypeV2Schema),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        sort: v.optional(v.pipe(v.string(), v.regex(/[a-zA-Z]+[:desc|:asc]/)), 'accountName:asc'),
        sensitive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/fundingAccounts',
    describeRoute({
      description: 'Create Funding Account',
      operationId: 'createFundingAccountV2',
      responses: {
        '202': {
          description: 'Funding Account Creation Request Accepted',
          headers: {
            Location: {
              description: 'Reference to status object',
              schema: { format: 'uri', type: 'string' },
            },
            'Retry-After': {
              description:
                'How long the user agent should wait before making a follow-up request (seconds)',
              schema: { type: 'integer' },
            },
          },
        },
        '400': {
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
      },
      summary: 'Create Funding Account',
      tags: ['Funding Manager Private'],
    }),
    validator('json', CreateFundingAccountRequestV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/fundingAccounts/:fundingAccountId',
    describeRoute({
      description: 'Get Funding Account by ID',
      operationId: 'getFundingAccountV2',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FundingAccountResponseV2Schema) } },
          description: 'Funding Account Response',
        },
        '400': { description: 'Bad Request' },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Get Funding Account',
      tags: ['Funding'],
    }),
    validator(
      'param',
      v.object({
        fundingAccountId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        sensitive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payors/:payorId',
    describeRoute({
      description: 'Get a Single Payor by Id.\n',
      operationId: 'getPayorByIdV2',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PayorV2Schema) } },
          description: 'Get Payor Details',
          'x-contracts': [
            {
              body: {
                address: {
                  city: 'San Francisco',
                  country: 'US',
                  line1: '101 California Street',
                  zipOrPostcode: 94111,
                },
                allowsLanguageChoice: false,
                collectiveAlias: 'MyAlias',
                dbaName: 'FlyByNight, Inc',
                kycState: 'PASSED_KYC',
                language: 'EN',
                manualLockout: false,
                maxMasterPayorAdmins: 2,
                payeeGracePeriodDays: 90,
                payeeGracePeriodProcessingEnabled: true,
                payorId: '0a818933-087d-47f2-ad83-2f986ed087eb',
                payorName: 'Joe',
                payorXid: 'ABC_12345678',
                primaryContactEmail: 'foo@example.com',
                primaryContactName: 'Joe',
                primaryContactPhone: 1231231234,
                reminderEmailsOptOut: false,
                supportContact: 'support@example.com',
              },
              contractId: 1,
              headers: { 'Content-Type': 'application/json;charset=UTF-8' },
            },
          ],
        },
        '400': {
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Payor Id Not Found',
          'x-contracts': [{ contractId: 2 }],
        },
      },
      summary: 'Get Payor',
      tags: ['Payors'],
    }),
    validator(
      'param',
      v.object({
        payorId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sourceAccounts',
    describeRoute({
      deprecated: true,
      description: 'List source accounts.',
      operationId: 'getSourceAccountsV2',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListSourceAccountResponseV2Schema) } },
          description: 'List Source Account response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Get list of source accounts',
      tags: ['Source Accounts'],
    }),
    validator(
      'query',
      v.object({
        physicalAccountName: v.optional(v.string()),
        physicalAccountId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        payorId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        fundingAccountId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        sort: v.optional(
          v.pipe(v.string(), v.regex(/[fundingRef|name|balance]+[:desc|:asc]/)),
          'fundingRef:asc',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sourceAccounts/:sourceAccountId',
    describeRoute({
      deprecated: true,
      description: 'Get details about given source account.',
      operationId: 'getSourceAccountV2',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SourceAccountResponseV2Schema) } },
          description: 'Source account response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Get Source Account',
      tags: ['Source Accounts'],
    }),
    validator(
      'param',
      v.object({
        sourceAccountId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sourceAccounts/:sourceAccountId/fundingRequest',
    describeRoute({
      deprecated: true,
      description:
        'Instruct a funding request to transfer funds from the payor’s funding bank to the payor’s balance held within Velo  (202 - accepted, 400 - invalid request body, 404 - source account not found).',
      operationId: 'createFundingRequestV2',
      responses: {
        '202': { description: 'Request Accepted' },
        '400': {
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Create Funding Request',
      tags: ['Funding'],
    }),
    validator(
      'param',
      v.object({
        sourceAccountId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', FundingRequestV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sourceAccounts/:sourceAccountId/transfers',
    describeRoute({
      deprecated: true,
      description:
        "Transfer funds between source accounts for a Payor. The 'from' source account is identified in the URL, and is the account which will be debited. The 'to' (destination) source account is in the body, and is the account which will be credited. Both source accounts must belong to the same Payor. There must be sufficient balance in the 'from' source account, otherwise the transfer attempt will fail.",
      operationId: 'transferFundsV2',
      responses: {
        '204': { description: 'Request Processed' },
        '400': {
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Transfer Funds between source accounts',
      tags: ['Source Accounts'],
    }),
    validator(
      'param',
      v.object({
        sourceAccountId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', TransferRequestV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/supportedCountries',
    describeRoute({
      description: 'List the supported countries.',
      operationId: 'listSupportedCountriesV2',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SupportedCountriesResponseV2Schema) } },
          description: 'List of Supported Countries',
        },
      },
      security: [],
      summary: 'List Supported Countries',
      tags: ['Countries'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/users',
    describeRoute({
      description: 'Get a paginated response listing the Users',
      operationId: 'listUsers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PagedUserResponseSchema) } },
          description: 'Paginated list of Users filtered by query parameters',
        },
        '400': {
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
      },
      summary: 'List Users',
      tags: ['Users'],
    }),
    validator(
      'query',
      v.object({
        type: v.optional(UserTypeSchema),
        status: v.optional(UserStatusSchema),
        entityId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        payeeType: v.optional(PayeeTypeSchema),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        sort: v.optional(v.pipe(v.string(), v.regex(/[a-zA-Z]+[:desc|:asc]/)), 'email:asc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/invite',
    describeRoute({
      description: 'Create a User and invite them to the system\n',
      operationId: 'inviteUser',
      responses: {
        '204': { description: 'No Content. The user was invited successfully' },
        '400': {
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '409': {
          content: { 'application/json': { schema: resolver(InlineResponse409Schema) } },
          description: 'The request contained data that would result in a duplicate value\n',
        },
        '412': {
          content: { 'application/json': { schema: resolver(InlineResponse412Schema) } },
          description: 'The request could not be completed as a precondition was not met\n',
        },
      },
      summary: 'Invite a User',
      tags: ['Users'],
    }),
    validator('json', InviteUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/registration/sms',
    describeRoute({
      description:
        "<p>Register an Sms number and send an OTP to it </p>\n<p>Used for manual verification of a user </p>\n<p>The backoffice user initiates the request to send the OTP to the user's sms </p>\n<p>The user then reads back the OTP which the backoffice user enters in the verifactionCode property for requests that require it</p>\n",
      operationId: 'registerSms',
      responses: {
        '204': { description: 'request completed okay' },
        '400': {
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
      },
      summary: 'Register SMS Number',
      tags: ['Users'],
    }),
    validator('json', RegisterSmsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/users/self',
    describeRoute({
      description: "Get the user's details\n",
      operationId: 'getSelf',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserResponseSchema) } },
          description: 'Get User Details',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
      },
      summary: 'Get Self',
      tags: ['Users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/self/mfa/unregister',
    describeRoute({
      description:
        '<p>Unregister the MFA device for the user </p>\n<p>If the user does not require further verification then a register new MFA device token will be sent to them via their email address</p>\n',
      operationId: 'unregisterMFAForSelf',
      responses: {
        '204': { description: 'the MFA Type to unregister' },
        '400': {
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
      },
      summary: 'Unregister MFA for Self',
      tags: ['Users'],
    }),
    validator('header', v.partial(v.object({ authorization: v.string() }))),
    validator('json', SelfMFATypeUnregisterRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/self/password',
    describeRoute({
      description: 'Update password for self\n',
      operationId: 'updatePasswordSelf',
      responses: {
        '204': { description: 'the password was submitted and accepted' },
        '400': {
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
      },
      summary: 'Update Password for self',
      tags: ['Users'],
    }),
    validator('json', SelfUpdatePasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/self/password/validate',
    describeRoute({
      description: 'validate the password and return a score\n',
      operationId: 'validatePasswordSelf',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ValidatePasswordResponseSchema) } },
          description: 'the password was checked and a score returned',
        },
        '400': {
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
      },
      summary: 'Validate the proposed password',
      tags: ['Users'],
    }),
    validator('json', PasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/self/userDetailsUpdate',
    describeRoute({
      description:
        '<p>Update the profile details for the given user</p>\n<p>Only Payee user types are supported</p>\n',
      operationId: 'userDetailsUpdateForSelf',
      responses: {
        '204': { description: 'request completed okay' },
        '400': {
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '409': {
          content: { 'application/json': { schema: resolver(InlineResponse409Schema) } },
          description: 'The request contained data that would result in a duplicate value\n',
        },
      },
      summary: 'Update User Details for self',
      tags: ['Users'],
    }),
    validator('json', PayeeUserSelfUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/users/:userId',
    describeRoute({
      description: 'Get a Single User by Id.\n',
      operationId: 'getUserByIdV2',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserResponseSchema) } },
          description: 'Get User Details',
          'x-contracts': [
            {
              body: {
                email: 'foo@example.com',
                entityId: '93742f58-d584-4527-b187-19a90a70fe89',
                firstName: 'Foo',
                id: '5782f21b-03ab-4f4c-a2ca-ca1e1141eeee',
                lastName: 'Bar',
                lockedOut: false,
                mfaStatus: 'REGISTERED',
                mfaType: 'TOTP',
                primaryContactNumber: 44123555001,
                roles: ['payor.admin'],
                secondaryContactNumber: 44123555002,
                smsNumber: 44123555000,
                status: 'ENABLED',
              },
              contractId: 1,
              headers: { 'Content-Type': 'application/json' },
            },
          ],
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Get User',
      tags: ['Users'],
    }),
    validator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/users/:userId',
    describeRoute({
      description: 'Delete User by Id.\n',
      operationId: 'deleteUserByIdV2',
      responses: {
        '204': { description: 'request completed okay' },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Delete a User',
      tags: ['Users'],
    }),
    validator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/:userId/disable',
    describeRoute({
      description:
        '<p>If a user is enabled this endpoint will disable them </p>\n<p>The invoker must have the appropriate permission </p>\n<p>A user cannot disable themself </p>\n<p>When a user is disabled any active access tokens will be revoked and the user will not be able to log in</p>\n',
      operationId: 'disableUserV2',
      responses: {
        '204': { description: 'Success the user was disabled or was already disabled' },
        '400': {
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Disable a User',
      tags: ['Users'],
    }),
    validator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/:userId/enable',
    describeRoute({
      description:
        '<p>If a user has been disabled this endpoints will enable them </p>\n<p>The invoker must have the appropriate permission </p>\n<p>A user cannot enable themself </p>\n<p>If the user is a payor user and the payor is disabled this operation is not allowed</p>\n<p>If enabling a payor user would breach the limit for master admin payor users the request will be rejected </p>\n',
      operationId: 'enableUserV2',
      responses: {
        '204': { description: 'Success the user was enabled or was already enabled' },
        '400': {
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Enable a User',
      tags: ['Users'],
    }),
    validator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/:userId/mfa/unregister',
    describeRoute({
      description:
        '<p>Unregister the MFA device for the user </p>\n<p>If the user does not require further verification then a register new MFA device token will be sent to them via their email address</p>\n',
      operationId: 'unregisterMFA',
      responses: {
        '204': { description: 'the MFA Type to unregister' },
        '400': {
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Unregister MFA for the user',
      tags: ['Users'],
    }),
    validator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', UnregisterMFARequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/:userId/roleUpdate',
    describeRoute({
      description: "<p>Update the user's Role</p>\n",
      operationId: 'roleUpdate',
      responses: {
        '204': { description: 'request completed okay' },
        '400': {
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Update User Role',
      tags: ['Users'],
    }),
    validator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', RoleUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/:userId/tokens',
    describeRoute({
      description:
        '<p>Resend the specified token </p>\n<p>The token to resend must already exist for the user </p>\n<p>It will be revoked and a new one issued</p>\n',
      operationId: 'resendToken',
      responses: {
        '204': { description: 'request completed okay' },
        '400': {
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
      },
      summary: 'Resend a token',
      tags: ['Tokens', 'Users'],
    }),
    validator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', ResendTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/:userId/unlock',
    describeRoute({
      description: 'If a user is locked this endpoint will unlock them\n',
      operationId: 'unlockUserV2',
      responses: {
        '204': { description: 'Success the user was unlocked or was already unlocked' },
        '400': {
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Unlock a User',
      tags: ['Users'],
    }),
    validator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/:userId/userDetailsUpdate',
    describeRoute({
      description:
        '<p>Update the profile details for the given user</p>\n<p>When updating Payor users with the role of payor.master_admin a verificationCode is required</p>\n',
      operationId: 'userDetailsUpdate',
      responses: {
        '204': { description: 'request completed okay' },
        '400': {
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
        '409': {
          content: { 'application/json': { schema: resolver(InlineResponse409Schema) } },
          description: 'The request contained data that would result in a duplicate value\n',
        },
      },
      summary: 'Update User Details',
      tags: ['Users'],
    }),
    validator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', UserDetailsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
