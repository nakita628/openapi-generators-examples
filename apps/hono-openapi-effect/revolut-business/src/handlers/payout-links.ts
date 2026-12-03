import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CreatePayoutLinkRequestSchema,
  ErrorSchema,
  PayoutLinkInitialPropsSchema,
  PayoutLinkSchema,
  PayoutLinksSchema,
  PayoutLinkStateSchema,
} from '../components'

export const payoutLinksHandler = new Hono()
  .get(
    '/payout-links',
    describeRoute({
      summary: 'Retrieve a list of payout links',
      description:
        'Get all the links that you have created, or use the query parameters to filter the results.\n\nThe links are sorted by the `created_at` date in reverse chronological order.\n\nThe returned links are **paginated**. \nThe maximum number of payout links returned per page is specified by the `limit` parameter.\nTo get to the next page, make a new request and use the `created_at` date of the last payout link returned in the previous response.\n\n:::note\nThis feature is available in the UK, the EEA, AU, and SG.\n:::        \n\nFor more information, see the guides: [Send money via payout link](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payout-links).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payout links | Read | `payout-links:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'getPayoutLinks',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
      responses: {
        '200': {
          description: 'List of your payout links',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PayoutLinksSchema)),
              example: [
                {
                  id: '8e32b08a-e012-4530-bd15-c4e9ebde953d',
                  state: 'processed',
                  created_at: '2024-01-11T14:02:53.472318Z',
                  updated_at: '2024-01-11T14:05:02.962886Z',
                  counterparty_name: 'Jane Doe',
                  request_id: '5a7fcb46-4be4-47d4-a56f-27a2e5b78dMM',
                  expiry_date: '2023-07-18T14:02:53.717626Z',
                  payout_methods: ['revolut', 'bank_account', 'card'],
                  account_id: '85f515e4-588f-4496-a6a5-a7615a193e6b',
                  amount: 5.6,
                  currency: 'GBP',
                  counterparty_id: '2ef4618a-f258-4ac5-a846-ca6e089214f6',
                  transaction_id: '64ad618e-655a-a925-8425-2284c03f6c08',
                  reference: 'Bus ticket',
                  transfer_reason_code: 'travel',
                },
                {
                  id: '12dcd8c2-6408-458f-98a9-3f4abc180898',
                  state: 'active',
                  created_at: '2023-07-11T13:55:54.834963Z',
                  updated_at: '2023-07-11T14:02:12.868346Z',
                  counterparty_name: 'John Doe',
                  request_id: '5a7fcb46-4be4-47d4-a56f-27a2e5b78dd1',
                  expiry_date: '2023-07-18T13:55:55.082280Z',
                  payout_methods: ['revolut', 'bank_account'],
                  account_id: '85f515e4-588f-4496-a6a5-a7615a193e6b',
                  amount: 105.6,
                  currency: 'GBP',
                  url: 'https://business.revolut.com/p/uSJVAd5SnP1',
                  reference: 'Rent',
                  transfer_reason_code: 'property_rental',
                },
                {
                  id: 'd3b02315-044c-471f-ad41-59d9a4e3c538',
                  state: 'active',
                  created_at: '2023-07-11T13:53:45.986248Z',
                  updated_at: '2023-07-11T13:53:46.475470Z',
                  counterparty_name: 'John Smith',
                  request_id: 'rev-001',
                  expiry_date: '2023-07-18T13:53:46.474777Z',
                  payout_methods: ['revolut'],
                  account_id: '85f515e4-588f-4496-a6a5-a7615a193e6b',
                  amount: 15.6,
                  currency: 'GBP',
                  url: 'https://business.revolut.com/p/DPYtd2BUUwP',
                  reference: 'meal delivery',
                },
              ],
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                forbidden: {
                  summary: 'Action forbidden',
                  value: { message: 'This action is forbidden', code: 9002 },
                },
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      tags: ['Payout links'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(PayoutLinkStateSchema).check(Schema.isUnique())),
            ),
          ),
          created_before: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('the date-time at which the request is made'),
            ),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payout-links',
    describeRoute({
      summary: 'Create a payout link',
      operationId: 'createPayoutLink',
      description:
        "Create a payout link to send money even when you don't have the full banking details of the counterparty.  \nAfter you have created the link, send it to the recipient so that they can claim the payment.\n\n:::note\nThis feature is available in the UK, the EEA, AU, and SG.\n:::\n\nFor more information, see the guides: [Send money via payout link](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payout-links).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payout links | Write | `payout-links:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      security: [{ ApiKey: [] }, { AccessToken: ['PAY', 'WRITE'] }],
      responses: {
        '201': {
          description: 'Created payout link details',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PayoutLinkInitialPropsSchema)),
              example: {
                id: '12dcd8c2-6408-458f-98a9-3f4abc180898',
                state: 'active',
                created_at: '2023-07-11T13:55:54.834963Z',
                updated_at: '2023-07-11T13:55:55.082655Z',
                counterparty_name: 'John Smith',
                request_id: '5a7fcb46-4be4-47d4-a56f-27a2e5b78dd1',
                expiry_date: '2023-07-18T13:55:55.082280Z',
                payout_methods: ['revolut', 'bank_account', 'card'],
                account_id: '85f515e4-588f-4496-a6a5-a7615a193e6b',
                amount: 105.6,
                currency: 'GBP',
                url: 'https://business.revolut.com/p/uSJVAd5SnP1',
                reference: 'Rent',
                transfer_reason_code: 'property_rental',
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                required_param_missing: {
                  summary: 'Required parameter missing',
                  value: { message: "Required 'account_id' is missing", code: 3009 },
                },
                incorrect_param_format: {
                  summary: 'Incorrect parameter format',
                  value: {
                    message: "Value '123' is not in correct format for field 'account_id'",
                    code: 3000,
                  },
                },
                ivalid_json: {
                  summary: 'Invalid JSON',
                  value: { message: 'Cannot parse request: invalid JSON', code: 3000 },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              example: { message: 'This action is forbidden', code: 9002 },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      tags: ['Payout links'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreatePayoutLinkRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payout-links/:payout_link_id',
    describeRoute({
      summary: 'Retrieve a payout link',
      description:
        'Get the information about a specific link by its ID.\n\n:::note\nThis feature is available in the UK, the EEA, AU, and SG.\n:::\n\nFor more information, see the guides: [Send money via payout link](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payout-links).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payout links | Read | `payout-links:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'getPayoutLink',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
      responses: {
        '200': {
          description: 'The information about a specific link',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PayoutLinkSchema)),
              examples: {
                active_payout_link: {
                  summary: 'Active payout link',
                  value: { $ref: '#/components/examples/payoutLinkActive' },
                },
                processed_payout_link: {
                  summary: 'Processed payout link',
                  value: { $ref: '#/components/examples/payoutLinkProcessed' },
                },
                cancelled_payout_link: {
                  summary: 'Cancelled payout link',
                  value: { $ref: '#/components/examples/payoutLinkCancelled' },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                forbidden: {
                  summary: 'Action forbidden',
                  value: { message: 'This action is forbidden', code: 9002 },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              example: { message: 'Resource not found', code: 3006 },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      tags: ['Payout links'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ payout_link_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payout-links/:payout_link_id/cancel',
    describeRoute({
      summary: 'Cancel a payout link',
      operationId: 'cancelPayoutLink',
      description:
        "Cancel a payout link. You can only cancel a link that hasn't been claimed yet. \nA successful request does not get any content in response.\n\n:::note\nThis feature is available in the UK, the EEA, AU, and SG.\n:::\n\nFor more information, see the guides: [Send money via payout link](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payout-links).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payout links | Write | `payout-links:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      security: [{ ApiKey: [] }, { AccessToken: ['READ', 'WRITE'] }],
      responses: {
        '204': { description: 'Payout link has been cancelled' },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                forbidden: {
                  summary: 'Action forbidden',
                  value: { message: 'This action is forbidden', code: 9002 },
                },
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      tags: ['Payout links'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ payout_link_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
