import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AccessTokenResponseSchema,
  AccessTokenValidationRequestSchema,
  AuthResponseSchema,
  CreatePayorLinkRequestSchema,
  CreateWebhookRequestSchema,
  ErrorResponseSchema,
  FundingResponseSchema,
  GetFundingsResponseSchema,
  GetPayoutStatisticsSchema,
  PageResourceFundingPayorStatusAuditResponseFundingPayorStatusAuditResponseSchema,
  PaymentChannelRulesResponseSchema,
  PaymentDeltaResponseV1Schema,
  PayorBrandingResponseSchema,
  PayorCreateApiKeyRequestSchema,
  PayorCreateApiKeyResponseSchema,
  PayorCreateApplicationRequestSchema,
  PayorEmailOptOutRequestSchema,
  PayorLinksResponseSchema,
  PayorLogoRequestSchema,
  PayorV1Schema,
  PingResponseSchema,
  ResetPasswordRequestSchema,
  SetNotificationsRequestSchema,
  SupportedCountriesResponseSchema,
  UpdateWebhookRequestSchema,
  WebhookResponseSchema,
  WebhooksResponseSchema,
  WithdrawPaymentRequestSchema,
  InlineResponse400Schema,
  InlineResponse401Schema,
  InlineResponse403Schema,
  InlineResponse404Schema,
  InlineResponse409Schema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/authenticate',
    describeRoute({
      description:
        '<p>Use this endpoint to obtain an access token for calling Velo Payments APIs. </p>\n<p>You need your API key and API secret issued by Velo</p>\n<p>To login and get an access token the API key and API secret must be Base64 encoded by concatenating them with a colon between them</p>\n<p>e.g. Given an ApiKey: 44a9537d-d55d-4b47-8082-14061c2bcdd8 and ApiSecret: c396b26b-137a-44fd-87f5-34631f8fd529</p>\n<p>Using a Base64 encode function Base64Encoder().encode("44a9537d-d55d-4b47-8082-14061c2bcdd8:c396b26b-137a-44fd-87f5-34631f8fd529")</p>\n<p>Included as a Basic Authorization header: -H "Authorization: Basic NDRhOTUzN2QtZDU1ZC00YjQ3LTgwODItMTQwNjFjMmJjZGQ4OmMzOTZiMjZiLTEzN2EtNDRmZC04N2Y1LTM0NjMxZjhmZDUyOQ==" </p>\n',
      operationId: 'veloAuth',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AuthResponseSchema)) },
          },
          description: 'Valid Authenication response',
          headers: {
            'Cache-Control': {
              description: 'Ensure clients do not cache request',
              required: true,
              schema: { default: 'no-store', type: 'string' },
            },
            Pragma: {
              description: 'Ensure clients do not cache request',
              required: true,
              schema: { default: 'no-cache', type: 'string' },
            },
          },
        },
      },
      security: [{ basicAuth: [] }],
      summary: 'Authentication endpoint',
      tags: ['Login'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          grant_type: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('client_credentials')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/deltas/fundings',
    describeRoute({
      description: 'Get funding audit deltas for a payor',
      operationId: 'listFundingAuditDeltas',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  PageResourceFundingPayorStatusAuditResponseFundingPayorStatusAuditResponseSchema,
                ),
              ),
            },
          },
          description: 'Funding Account Deltas',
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
      summary: 'Get Funding Audit Delta',
      tags: ['Funding'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payorId: Schema.String.check(Schema.isUUID()),
          updatedSince: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/deltas/payments',
    describeRoute({
      deprecated: true,
      description: 'Deprecated (use /v4/payments/deltas instead)',
      operationId: 'listPaymentChanges',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentDeltaResponseV1Schema)),
            },
          },
          description: 'Details of Payment Changes',
        },
        '400': { description: 'Bad Request' },
      },
      summary: 'V1 List Payment Changes',
      tags: ['Payment Audit Service (Deprecated)'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payorId: Schema.String.check(Schema.isUUID()),
          updatedSince: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/fundings/:fundingId',
    describeRoute({
      description: 'Get Funding by Id',
      operationId: 'getFundingByIdV1',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FundingResponseSchema)),
            },
          },
          description: 'Funding response',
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
      summary: 'Get Funding',
      tags: ['Funding'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ fundingId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/logout',
    describeRoute({
      description:
        '<p>Given a valid access token in the header then log out the authenticated user or client </p>\n<p>Will revoke the token</p>\n',
      operationId: 'logout',
      responses: {
        '204': { description: 'User has been logged out' },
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
      summary: 'Logout',
      tags: ['Login'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/password/reset',
    describeRoute({
      description:
        '<p>Reset password </p>\n<p>An email with an embedded link will be sent to the receipient of the email address </p>\n<p>The link will contain a token to be used for resetting the password </p>\n',
      operationId: 'resetPassword',
      responses: {
        '204': { description: 'the request was accepted' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse400Schema)),
            },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
      },
      security: [],
      summary: 'Reset password',
      tags: ['Login'],
    }),
    validator('json', Schema.toStandardSchemaV1(ResetPasswordRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/paymentChannelRules',
    describeRoute({
      description: 'List the country specific payment channel rules.',
      operationId: 'listPaymentChannelRulesV1',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentChannelRulesResponseSchema)),
            },
          },
          description: 'List Payment Channel Country Rules',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
      },
      summary: 'List Payment Channel Country Rules',
      tags: ['Countries'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/paymentaudit/fundings',
    describeRoute({
      deprecated: true,
      description: 'Deprecated (use /v4/paymentaudit/fundings)',
      operationId: 'getFundingsV1',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetFundingsResponseSchema)),
            },
          },
          description: 'Get Fundings normal response',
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
      summary: 'V1 Get Fundings for Payor',
      tags: ['Payment Audit Service (Deprecated)'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payorId: Schema.String.check(Schema.isUUID()),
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
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/paymentaudit/payoutStatistics',
    describeRoute({
      deprecated: true,
      description: 'Deprecated (Use /v4/paymentaudit/payoutStatistics)',
      operationId: 'getPayoutStatsV1',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetPayoutStatisticsSchema)),
            },
          },
          description: 'Payout Statistics response',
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
      summary: 'V1 Get Payout Statistics',
      tags: ['Payment Audit Service (Deprecated)'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payments/:paymentId/withdraw',
    describeRoute({
      description:
        "<p>withdraw a payment </p>\n<p>There are a variety of reasons why this can fail</p>\n<ul>\n    <li>the payment must be in a state of 'accepted' or 'unfunded'</li>\n    <li>the payout must not be in a state of 'instructed'</li>\n</ul>\n",
      operationId: 'withdrawPayment',
      responses: {
        '204': { description: 'The payment was withdrawn' },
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
      summary: 'Withdraw a Payment',
      tags: ['Payouts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(WithdrawPaymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payorLinks',
    describeRoute({
      description:
        '<p>If the payor is set up as part of a hierarchy you can use this API to traverse the hierarchy</p>\n',
      operationId: 'payorLinksV1',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PayorLinksResponseSchema)),
            },
          },
          description: 'Details of Payor Links',
          'x-contracts': [
            {
              body: {
                links: [
                  {
                    fromPayorId: '51e93026-2f47-4dfd-a5ff-c0da0954a847',
                    linkId: '65514617-d18d-4bb4-8cee-09b3e7625fc9',
                    linkType: 'PARENT_OF',
                    toPayorId: 'b0b09d8a-866c-4703-833e-2ff9106e185b',
                  },
                  {
                    fromPayorId: 'b0b09d8a-866c-4703-833e-2ff9106e185b',
                    linkId: '6a91b045-6f42-4f9f-a627-f97f66d39bef',
                    linkType: 'PARENT_OF',
                    toPayorId: '15486051-aa39-430d-8926-a4bc2fea1d04',
                  },
                ],
                payors: [
                  { payorId: '51e93026-2f47-4dfd-a5ff-c0da0954a847', payorName: 'Payor One' },
                  { payorId: 'b0b09d8a-866c-4703-833e-2ff9106e185b', payorName: 'Payor Two' },
                  { payorId: '15486051-aa39-430d-8926-a4bc2fea1d04', payorName: 'Payor Three' },
                ],
              },
              contractId: 1,
              headers: { 'Content-Type': 'application/json' },
              matchers: { headers: [{ key: 'Content-Type', regex: 'application/json.*' }] },
            },
            {
              body: {
                links: [
                  {
                    fromPayorId: '51e93026-2f47-4dfd-a5ff-c0da0954a847',
                    linkId: '65514617-d18d-4bb4-8cee-09b3e7625fc9',
                    linkType: 'PARENT_OF',
                    toPayorId: 'b0b09d8a-866c-4703-833e-2ff9106e185b',
                  },
                  {
                    fromPayorId: 'b0b09d8a-866c-4703-833e-2ff9106e185b',
                    linkId: '6a91b045-6f42-4f9f-a627-f97f66d39bef',
                    linkType: 'PARENT_OF',
                    toPayorId: '15486051-aa39-430d-8926-a4bc2fea1d04',
                  },
                ],
                payors: [
                  {
                    kycState: 'FAILED_KYC',
                    payorId: '51e93026-2f47-4dfd-a5ff-c0da0954a847',
                    payorName: 'Payor One',
                    primaryContactEmail: 'payorone@somewhere.com',
                  },
                  {
                    kycState: 'PASSED_KYC',
                    payorId: 'b0b09d8a-866c-4703-833e-2ff9106e185b',
                    payorName: 'Payor Two',
                    primaryContactEmail: 'payortwo@anothersite.com',
                  },
                  {
                    kycState: 'REQUIRES_KYC',
                    payorId: '15486051-aa39-430d-8926-a4bc2fea1d04',
                    payorName: 'Payor Three',
                    primaryContactEmail: 'payorthree@example.com',
                  },
                ],
              },
              contractId: 2,
              headers: { 'Content-Type': 'application/json' },
              matchers: { headers: [{ key: 'Content-Type', regex: 'application/json.*' }] },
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
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse404Schema)),
            },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'List Payor Links',
      tags: ['Payor Hierarchy'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          descendantsOfPayor: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          parentOfPayor: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          fields: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payorLinks',
    describeRoute({
      description: 'This endpoint allows you to create a payor link.',
      operationId: 'createPayorLinks',
      responses: {
        '201': {
          description: 'HTTP Creeated',
          headers: {
            Location: {
              description: 'URI to location of created resource',
              schema: { example: 'http://example.com/resourcepath/123123123', type: 'string' },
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
      security: [{ oAuthVeloBackOffice: [] }],
      summary: 'Create a Payor Link',
      tags: ['Payors Private'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreatePayorLinkRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payors/:payorId',
    describeRoute({
      deprecated: true,
      description: '<p>Get a Single Payor by Id.</p>\n<p>deprecated since v2.10 - Use /v2/payors\n',
      operationId: 'getPayorByIdV1',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PayorV1Schema)) },
          },
          description: 'Get Payor Details',
          'x-contracts': [
            {
              body: {
                address: {
                  city: 'San Francisco',
                  country: 'US',
                  line1: '101 California Street',
                  zipOrPostcode: '94111',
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
  .post(
    '/v1/payors/:payorId/applications',
    describeRoute({
      description:
        '<p>Create an application for the given Payor ID.</p>\n<p>Applications provide a means to group your API Keys</p>\n<p>For example you might have an SAP application that you wish to integrate with Velo</p>\n<p>You can create an application and then create one or more API keys for the application</p>\n',
      operationId: 'payorCreateApplicationV1',
      responses: {
        '201': {
          description: 'Success',
          headers: {
            Location: {
              description: 'location',
              schema: {
                example:
                  '<p>HTTP/1.1 201 Created</p>\n<p>Location: https://api.sandbox.velopayments.com/v1/payors/2e144160-e87f-4976-b577-6087e683f419/applications/8701c174-b64a-476a-ab1a-4af27f09f0b8</p>\n',
                type: 'string',
              },
            },
          },
          'x-contracts': [
            { contractId: 1, mathers: { headers: [{ key: 'Location', predefined: 'non_blank' }] } },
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
      summary: 'Create Application',
      tags: ['Payors'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ payorId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(PayorCreateApplicationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payors/:payorId/applications/:applicationId/keys',
    describeRoute({
      description:
        '<p>Create an an API key for the given payor Id and application Id</p>\n<p>You can create multiple API Keys for a given application</p>\n<p>API Keys are programmatic users for integrating your application with the Velo platform</p>\n',
      operationId: 'payorCreateApiKeyV1',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PayorCreateApiKeyResponseSchema)),
            },
          },
          description: 'HTTP Ok, key created',
          'x-contracts': [
            {
              body: {
                apiKey: '385d4506-e7dd-446e-a092-5f30b98e7b26',
                apiSecret: 'f25767d9-342a-48ac-a788-0a7a38ae6fb3',
              },
              contractId: 4,
              headers: { 'Content-Type': 'application/json' },
              matchers: {
                body: [
                  { path: '$.apiKey', predefined: 'non_empty', type: 'by_regex' },
                  { path: '$.apiSecret', predefined: 'non_empty', type: 'by_regex' },
                ],
                headers: [{ key: 'Content-Type', regex: 'application/json.*' }],
              },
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
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse404Schema)),
            },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Create API Key',
      tags: ['Payors'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payorId: Schema.String.check(Schema.isUUID()),
          applicationId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PayorCreateApiKeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payors/:payorId/branding',
    describeRoute({
      description: 'Get the payor branding details.',
      operationId: 'payorGetBranding',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PayorBrandingResponseSchema)),
            },
          },
          description: 'HTTP Ok, key created',
          'x-contracts': [
            {
              body: {
                collectiveAlias: 'customer',
                dbaName: 'FlybyNight Inc',
                logoUrl: 'http://example.com',
                payorName: 'Payor1',
                supportContact: 'support@example.com',
              },
              contractId: 1,
              matchers: {
                body: [
                  { path: '$.payorName', predefined: 'non_empty', type: 'by_regex' },
                  { path: '$.logoUrl', predefined: 'non_empty', type: 'by_regex' },
                  { path: '$.collectiveAlias', predefined: 'non_empty', type: 'by_regex' },
                  { path: '$.supportContact', predefined: 'non_empty', type: 'by_regex' },
                  { path: '$.dbaName', predefined: 'non_empty', type: 'by_regex' },
                ],
                headers: [{ key: 'Content_type', regex: 'application/json.*' }],
              },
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
      summary: 'Get Branding',
      tags: ['Payors'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ payorId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payors/:payorId/branding/logos',
    describeRoute({
      description:
        '<p>Add Payor Logo</p>\n<p>Logo file is used in your branding and emails sent to payees</p>\n',
      operationId: 'payorAddPayorLogoV1',
      responses: {
        '204': { description: 'No Content' },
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
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse404Schema)),
            },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Add Logo',
      tags: ['Payors'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ payorId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('form', Schema.toStandardSchemaV1(PayorLogoRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payors/:payorId/reminderEmailsUpdate',
    describeRoute({
      description:
        'Update the emailRemindersOptOut field for a Payor. This API can be used to opt out\nor opt into Payor Reminder emails. These emails are typically around payee events\nsuch as payees registering and onboarding.\n',
      operationId: 'payorEmailOptOut',
      responses: {
        '202': { description: 'HTTP Accepted', 'x-contracts': [{ contractId: 1 }] },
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
      summary: 'Reminder Email Opt-Out',
      tags: ['Payors'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ payorId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(PayorEmailOptOutRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sourceAccounts/:sourceAccountId/notifications',
    describeRoute({
      deprecated: true,
      description:
        '<p>Set notifications for a given source account</p>\n<p>deprecated since 2.34 (use v3 version)</p>\n',
      operationId: 'setNotificationsRequest',
      responses: {
        '204': { description: 'Request Fulfilled' },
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
      summary: 'Set notifications',
      tags: ['Source Accounts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sourceAccountId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SetNotificationsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/supportedCountries',
    describeRoute({
      deprecated: true,
      description:
        '<p>List the supported countries.</p>\n<p>This version will be retired in March 2020. Use /v2/supportedCountries</p>\n',
      operationId: 'listSupportedCountriesV1',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SupportedCountriesResponseSchema)),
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
  .post(
    '/v1/validate',
    describeRoute({
      description:
        '<p>The second part of login involves validating using an MFA device</p>\n<p>An access token with PRE_AUTH authorities is required</p>\n',
      operationId: 'validateAccessToken',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessTokenResponseSchema)),
            },
          },
          description: 'User request has been validated',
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
      summary: 'validate',
      tags: ['Login'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AccessTokenValidationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks',
    describeRoute({
      description: 'List the details about the webhooks for the given payor.',
      operationId: 'listWebhooksV1',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhooksResponseSchema)),
            },
          },
          description: 'Webhook response',
        },
        '400': { description: 'Invalid Request Parameters' },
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
      summary: 'List the details about the webhooks for the given payor.',
      tags: ['Webhooks'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          payorId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/webhooks',
    describeRoute({
      description: 'Create Webhook',
      operationId: 'createWebhookV1',
      responses: {
        '201': {
          description: 'Webhook Created',
          headers: {
            Location: { description: 'Reference to Webhook object', schema: { type: 'string' } },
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
      summary: 'Create Webhook',
      tags: ['Webhooks'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateWebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks/:webhookId',
    describeRoute({
      description: 'Get details about the given webhook.',
      operationId: 'getWebhookV1',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookResponseSchema)),
            },
          },
          description: 'Webhook response',
        },
        '400': { description: 'Bad Request, Invalid path parameter' },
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
      summary: 'Get details about the given webhook.',
      tags: ['Webhooks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/webhooks/:webhookId',
    describeRoute({
      description: 'Update Webhook',
      operationId: 'updateWebhookV1',
      responses: {
        '204': { description: 'Webhook Updated' },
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
      summary: 'Update Webhook',
      tags: ['Webhooks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateWebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/webhooks/:webhookId/ping',
    describeRoute({
      operationId: 'pingWebhookV1',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PingResponseSchema)) },
          },
          description: 'Send ping',
        },
        '400': { description: 'Bad Request, Invalid path parameter' },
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
      tags: ['Webhooks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
