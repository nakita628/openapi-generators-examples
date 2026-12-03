import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SupportedCurrencyResponseV2Schema)),
            },
          },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListFundingAccountsResponseV2Schema)),
            },
          },
          description: 'Get Funding Accounts Response',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse400Schema)),
            },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
      },
      summary: 'Get Funding Accounts',
      tags: ['Funding'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          name: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
          currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['USD'] })),
          type: Schema.optionalKey(FundingAccountTypeV2Schema),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          sort: Schema.String.check(Schema.isPattern(/[a-zA-Z]+[:desc|:asc]/)).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('accountName:asc')),
          ),
          sensitive: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse400Schema)),
            },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
      },
      summary: 'Create Funding Account',
      tags: ['Funding Manager Private'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateFundingAccountRequestV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/fundingAccounts/:fundingAccountId',
    describeRoute({
      description: 'Get Funding Account by ID',
      operationId: 'getFundingAccountV2',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FundingAccountResponseV2Schema)),
            },
          },
          description: 'Funding Account Response',
        },
        '400': { description: 'Bad Request' },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse404Schema)),
            },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Get Funding Account',
      tags: ['Funding'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ fundingAccountId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sensitive: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PayorV2Schema)) },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse400Schema)),
            },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Payor Id Not Found',
          'x-contracts': [{ contractId: 2 }],
        },
      },
      summary: 'Get Payor',
      tags: ['Payors'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ payorId: Schema.String.check(Schema.isUUID()) })),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListSourceAccountResponseV2Schema)),
            },
          },
          description: 'List Source Account response',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse400Schema)),
            },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse404Schema)),
            },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Get list of source accounts',
      tags: ['Source Accounts'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          physicalAccountName: Schema.optionalKey(Schema.String),
          physicalAccountId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          fundingAccountId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          sort: Schema.String.check(
            Schema.isPattern(/[fundingRef|name|balance]+[:desc|:asc]/),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('fundingRef:asc'))),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceAccountResponseV2Schema)),
            },
          },
          description: 'Source account response',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse400Schema)),
            },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse404Schema)),
            },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Get Source Account',
      tags: ['Source Accounts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sourceAccountId: Schema.String.check(Schema.isUUID()) }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse400Schema)),
            },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse404Schema)),
            },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Create Funding Request',
      tags: ['Funding'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sourceAccountId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(FundingRequestV2Schema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse400Schema)),
            },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse404Schema)),
            },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Transfer Funds between source accounts',
      tags: ['Source Accounts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sourceAccountId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TransferRequestV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/supportedCountries',
    describeRoute({
      description: 'List the supported countries.',
      operationId: 'listSupportedCountriesV2',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SupportedCountriesResponseV2Schema)),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PagedUserResponseSchema)),
            },
          },
          description: 'Paginated list of Users filtered by query parameters',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse400Schema)),
            },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
      },
      summary: 'List Users',
      tags: ['Users'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(UserTypeSchema),
          status: Schema.optionalKey(UserStatusSchema),
          entityId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          payeeType: Schema.optionalKey(PayeeTypeSchema),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          sort: Schema.String.check(Schema.isPattern(/[a-zA-Z]+[:desc|:asc]/)).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('email:asc')),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse400Schema)),
            },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse409Schema)),
            },
          },
          description: 'The request contained data that would result in a duplicate value\n',
        },
        '412': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse412Schema)),
            },
          },
          description: 'The request could not be completed as a precondition was not met\n',
        },
      },
      summary: 'Invite a User',
      tags: ['Users'],
    }),
    validator('json', Schema.toStandardSchemaV1(InviteUserRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse400Schema)),
            },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
      },
      summary: 'Register SMS Number',
      tags: ['Users'],
    }),
    validator('json', Schema.toStandardSchemaV1(RegisterSmsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/users/self',
    describeRoute({
      description: "Get the user's details\n",
      operationId: 'getSelf',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserResponseSchema)) },
          },
          description: 'Get User Details',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse400Schema)),
            },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
      },
      summary: 'Unregister MFA for Self',
      tags: ['Users'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SelfMFATypeUnregisterRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse400Schema)),
            },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
      },
      summary: 'Update Password for self',
      tags: ['Users'],
    }),
    validator('json', Schema.toStandardSchemaV1(SelfUpdatePasswordRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/self/password/validate',
    describeRoute({
      description: 'validate the password and return a score\n',
      operationId: 'validatePasswordSelf',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ValidatePasswordResponseSchema)),
            },
          },
          description: 'the password was checked and a score returned',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse400Schema)),
            },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
      },
      summary: 'Validate the proposed password',
      tags: ['Users'],
    }),
    validator('json', Schema.toStandardSchemaV1(PasswordRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse400Schema)),
            },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse409Schema)),
            },
          },
          description: 'The request contained data that would result in a duplicate value\n',
        },
      },
      summary: 'Update User Details for self',
      tags: ['Users'],
    }),
    validator('json', Schema.toStandardSchemaV1(PayeeUserSelfUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/users/:userId',
    describeRoute({
      description: 'Get a Single User by Id.\n',
      operationId: 'getUserByIdV2',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserResponseSchema)) },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse404Schema)),
            },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Get User',
      tags: ['Users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse404Schema)),
            },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Delete a User',
      tags: ['Users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse400Schema)),
            },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse404Schema)),
            },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Disable a User',
      tags: ['Users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse400Schema)),
            },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse404Schema)),
            },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Enable a User',
      tags: ['Users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse400Schema)),
            },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse404Schema)),
            },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Unregister MFA for the user',
      tags: ['Users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(UnregisterMFARequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse400Schema)),
            },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse404Schema)),
            },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Update User Role',
      tags: ['Users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(RoleUpdateRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse400Schema)),
            },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
      },
      summary: 'Resend a token',
      tags: ['Tokens', 'Users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ResendTokenRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse400Schema)),
            },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse404Schema)),
            },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Unlock a User',
      tags: ['Users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse400Schema)),
            },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse404Schema)),
            },
          },
          description: 'The resource was not found or is no longer available\n',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse409Schema)),
            },
          },
          description: 'The request contained data that would result in a duplicate value\n',
        },
      },
      summary: 'Update User Details',
      tags: ['Users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(UserDetailsUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
