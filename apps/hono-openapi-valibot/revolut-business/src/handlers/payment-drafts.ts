import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CreatePaymentDraftRequestSchema,
  CreatePaymentDraftResponseSchema,
  CreatePaymentDraftPaymentResponseSchema,
  ErrorWithIdSchema,
  PaymentDraftResponseSchema,
  PaymentDraftsResponseSchema,
  PaymentRequestSchema,
  UpdateDraftPaymentRequestSchema,
  UpdatePaymentDraftRequestSchema,
} from '../components'

export const paymentDraftsHandler = new Hono()
  .get(
    '/payment-drafts',
    describeRoute({
      summary: 'Retrieve a list of payment drafts',
      operationId: 'getPaymentDrafts',
      description:
        "Get the list of payment drafts that haven't been [sent for processing](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts#send-drafts-for-processing).\n\nBy default, only payment drafts created with the API (including [Draft payment](https://developer.revolut.com/docs/api/open-banking#tag-draft-payment) endpoints) are returned. To retrieve drafts from other sources, use the `source` parameter.\n\nThe response lists the drafts with their details, such as the number of payments included in the draft, but not the payment details.\n\nFor more information, see the guides: [Payment drafts](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payment drafts | Read | `payment-drafts:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
      responses: {
        '200': {
          description: 'List of payment drafts',
          content: {
            'application/json': {
              schema: resolver(PaymentDraftsResponseSchema),
              example: {
                payment_orders: [
                  {
                    id: 'e7e54cb2-861a-aaaa-80e9-3e6600f3db10',
                    scheduled_for: '2026-06-24',
                    title: 'Draft Payment through API',
                    payments_count: 1,
                    source: 'api',
                  },
                ],
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorWithIdSchema) } },
        },
      },
      tags: ['Payment drafts'],
    }),
    validator(
      'query',
      v.partial(v.object({ source: v.picklist(['api', 'integration', 'email', 'all']) })),
    ),
    validator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment-drafts',
    describeRoute({
      summary: 'Create a payment draft',
      operationId: 'createPaymentDraft',
      description:
        "Create a payment draft.\n\nWhen you create a payment draft, it stays a draft until you [send it for processing as payment](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts#send-drafts-for-processing) in the [Revolut Business app](https://business.revolut.com/).\n\nUntil then, you can [delete](https://developer.revolut.com/docs/api/business#delete-payment-draft) the draft if you no longer wish to proceed with it.\n\n:::note\nIf you or the payment you're making is subject to an [approval process](https://help.revolut.com/business/help/managing-my-business/users-and-employees/how-can-i-set-payment-approval-rules/), when you send the draft for processing, the payment goes into the `Pending review` state.\nBefore it can be processed, the business owner, administrator, or another team member designated as an approver must approve it in the Revolut Business app.\n:::\n\nFor more information on use cases and other details, see the guides: [Payment drafts](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payment drafts | Write | `payment-drafts:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      security: [{ ApiKey: [] }, { AccessToken: ['READ', 'WRITE'] }],
      tags: ['Payment drafts'],
      responses: {
        '201': {
          description: 'The ID of the payment draft that was created',
          content: {
            'application/json': {
              schema: resolver(CreatePaymentDraftResponseSchema),
              example: { id: 'e7e54cb2-861a-aaaa-80e9-3e6600f3db10' },
            },
          },
        },
        '204': { description: 'No payments provided' },
        '400': {
          description:
            'Bad Request\n\nReturned, for example, when a required parameter is missing or malformatted, or when the request contains incompatible parameters.',
          content: {
            'application/json': {
              schema: resolver(ErrorWithIdSchema),
              examples: {
                charge_bearer_bulk_payments: {
                  summary: 'Charge bearer cannot be used with bulk payments',
                  value: {
                    code: 2101,
                    message: 'Charge bearer is not supported for bulk payments.',
                  },
                },
                charge_bearer_not_eligible: {
                  summary: 'Charge bearer not supported for the given recipient',
                  value: { code: 3287, message: 'Recipient not eligible for SWIFT SHA/OUR' },
                },
                currency_should_match: {
                  summary: 'Payment currency must match the recipient account currency',
                  value: {
                    code: 3452,
                    message:
                      'Payment draft currency should match with recipient currency [USD] but is [EUR]',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorWithIdSchema) } },
        },
      },
    }),
    validator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    validator('json', CreatePaymentDraftRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment-drafts/:payment_draft_id',
    describeRoute({
      summary: 'Retrieve a payment draft',
      operationId: 'getPaymentDraft',
      description:
        'Get the information about a specific payment draft by ID.\n\nReturns drafts created with the API or via the [Revolut Business app](https://business.revolut.com/).\n\nThe response lists the details of the payment(s) included in the draft, as well as the draft details.\n\nFor more information, see the guides: [Payment drafts](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payment drafts | Read | `payment-drafts:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
      tags: ['Payment drafts'],
      responses: {
        '200': {
          description: 'The information about a specific payment draft',
          content: {
            'application/json': {
              schema: resolver(PaymentDraftResponseSchema),
              example: {
                title: 'Draft Payment through API',
                scheduled_for: '2026-06-24',
                payments: [
                  {
                    id: '67b38771-3db0-4cf0-bdc0-aaaa1284ab81',
                    amount: { amount: 123, currency: 'GBP' },
                    reference: 'Draft Payment through API',
                    account_id: '05018b0d-e67c-4fec-aaaa-415e9da9432c',
                    receiver: { counterparty_id: 'c71af44d-aaaa-4e1a-84bb-17589c81f022' },
                    state: 'CREATED',
                    current_charge_options: {
                      from: { amount: 123, currency: 'GBP' },
                      to: { amount: 123, currency: 'GBP' },
                      rate: '1.0000',
                      fee: { amount: 0, currency: 'GBP' },
                    },
                  },
                ],
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorWithIdSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        payment_draft_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/payment-drafts/:payment_draft_id',
    describeRoute({
      summary: 'Delete a payment draft',
      operationId: 'deletePaymentDraft',
      description:
        "Delete a payment draft with the given ID.\n\nYou can delete a payment draft only if it hasn't been [sent for processing](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts#send-drafts-for-processing).\n\nFor more information, see the guides: [Payment drafts](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payment drafts | Write | `payment-drafts:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      security: [{ ApiKey: [] }, { AccessToken: ['READ', 'WRITE'] }],
      tags: ['Payment drafts'],
      responses: {
        '204': { description: 'The payment draft was successfully deleted' },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorWithIdSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        payment_draft_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/payment-drafts/:payment_draft_id',
    describeRoute({
      summary: 'Update a payment draft',
      operationId: 'updatePaymentDraft',
      description:
        'Update the metadata of a payment draft (`title` and/or `schedule_for`).\n\n:::note\n- You can update drafts created with the API or via the Revolut Business app.\n- The `schedule_for` date must be in the future.\n:::\n\nAll fields are optional — omitting a field leaves it unchanged.\n\nFor more information, see the guides: [Payment drafts](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payment drafts | Write | `payment-drafts:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['READ', 'WRITE'] }],
      tags: ['Payment drafts'],
      responses: {
        '204': { description: 'The payment draft was successfully updated' },
        '400': {
          description:
            'Bad Request\n\nReturned, for example, when a required parameter is missing or malformatted.',
          content: { 'application/json': { schema: resolver(ErrorWithIdSchema) } },
        },
        '404': {
          description: 'The specified payment draft was not found.',
          content: {
            'application/json': {
              schema: resolver(ErrorWithIdSchema),
              examples: {
                draft_not_found: {
                  summary: 'Payment draft not found',
                  value: { code: 3006, message: 'The specified payment draft was not found' },
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity\n\nReturned when the payment draft cannot be modified.',
          content: {
            'application/json': {
              schema: resolver(ErrorWithIdSchema),
              examples: {
                created_by_other_source: {
                  summary: 'Draft created by other source cannot be modified',
                  value: {
                    code: 3100,
                    message: 'Payment draft was created via Partner API and cannot be updated',
                  },
                },
                already_processed: {
                  summary: 'Draft is already processed',
                  value: { code: 3417, message: 'Payment draft is already processed' },
                },
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorWithIdSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        payment_draft_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    validator('json', UpdatePaymentDraftRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment-drafts/:payment_draft_id/payments',
    describeRoute({
      summary: 'Add a payment to a payment draft',
      operationId: 'addPaymentDraftPayment',
      description:
        'Add a new payment to an existing payment draft.\n\n:::note\nYou can add payments to drafts created with the API or via the Revolut Business app.\n:::\n\nThe payment uses the same shape as the payments in the [create payment draft](#create-payment-draft) request.\n\nFor more information, see the guides: [Payment drafts](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payment drafts | Write | `payment-drafts:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['READ', 'WRITE'] }],
      tags: ['Payment drafts'],
      responses: {
        '201': {
          description: 'The ID of the payment that was added to the draft',
          content: {
            'application/json': {
              schema: resolver(CreatePaymentDraftPaymentResponseSchema),
              example: { id: 'a1b2c3d4-0000-0000-0000-000000000002' },
            },
          },
        },
        '400': {
          description:
            'Bad Request\n\nReturned, for example, when a required parameter is missing or malformatted.',
          content: { 'application/json': { schema: resolver(ErrorWithIdSchema) } },
        },
        '404': {
          description: 'The specified payment draft was not found.',
          content: {
            'application/json': {
              schema: resolver(ErrorWithIdSchema),
              examples: {
                draft_not_found: {
                  summary: 'Payment draft not found',
                  value: { code: 3006, message: 'The specified payment draft was not found' },
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity\n\nReturned when the payment draft cannot be modified.',
          content: {
            'application/json': {
              schema: resolver(ErrorWithIdSchema),
              examples: {
                created_by_other_source: {
                  summary: 'Draft created by other source cannot be modified',
                  value: {
                    code: 3100,
                    message: 'Payment draft was created via Partner API and cannot be updated',
                  },
                },
                already_processed: {
                  summary: 'Draft is already processed',
                  value: { code: 3417, message: 'Payment draft is already processed' },
                },
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorWithIdSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        payment_draft_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    validator('json', PaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/payment-drafts/:payment_draft_id/payments/:payment_id',
    describeRoute({
      summary: 'Delete a payment from a payment draft',
      operationId: 'deletePaymentDraftPayment',
      description:
        'Delete a single payment from a payment draft. Other payments in the draft are unaffected.\n\n:::note\nYou can delete payments from drafts created with the API or via the Revolut Business app.\n:::\n\nFor more information, see the guides: [Payment drafts](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payment drafts | Write | `payment-drafts:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['READ', 'WRITE'] }],
      tags: ['Payment drafts'],
      responses: {
        '204': { description: 'The payment was successfully removed from the draft' },
        '404': {
          description: 'The specified payment draft or payment was not found.',
          content: {
            'application/json': {
              schema: resolver(ErrorWithIdSchema),
              examples: {
                not_found: {
                  summary: 'Payment draft or payment not found',
                  value: {
                    code: 3006,
                    message: 'The specified payment draft or payment was not found',
                  },
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity\n\nReturned when the payment draft cannot be modified.',
          content: {
            'application/json': {
              schema: resolver(ErrorWithIdSchema),
              examples: {
                created_by_other_source: {
                  summary: 'Draft created by other source cannot be modified',
                  value: {
                    code: 3100,
                    message: 'Payment draft was created via Partner API and cannot be updated',
                  },
                },
                already_processed: {
                  summary: 'Draft is already processed',
                  value: { code: 3417, message: 'Payment draft is already processed' },
                },
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorWithIdSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        payment_draft_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        payment_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/payment-drafts/:payment_draft_id/payments/:payment_id',
    describeRoute({
      summary: 'Update a payment in a payment draft',
      operationId: 'updatePaymentDraftPayment',
      description:
        'Update the fields of a single payment within a payment draft.\n\n:::note\nYou can update payments in drafts created with the API or via the Revolut Business app.\n:::\n\nAll fields are optional — omit what should not change. Other payments in the draft are unaffected.\n\nFor more information, see the guides: [Payment drafts](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payment drafts | Write | `payment-drafts:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['READ', 'WRITE'] }],
      tags: ['Payment drafts'],
      responses: {
        '204': { description: 'The payment was successfully updated' },
        '400': {
          description:
            'Bad Request\n\nReturned, for example, when a required parameter is missing or malformatted.',
          content: { 'application/json': { schema: resolver(ErrorWithIdSchema) } },
        },
        '404': {
          description: 'The specified payment draft or payment was not found.',
          content: {
            'application/json': {
              schema: resolver(ErrorWithIdSchema),
              examples: {
                not_found: {
                  summary: 'Payment draft or payment not found',
                  value: {
                    code: 3006,
                    message: 'The specified payment draft or payment was not found',
                  },
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity\n\nReturned when the payment draft cannot be modified.',
          content: {
            'application/json': {
              schema: resolver(ErrorWithIdSchema),
              examples: {
                created_by_other_source: {
                  summary: 'Draft created by other source cannot be modified',
                  value: {
                    code: 3100,
                    message: 'Payment draft was created via Partner API and cannot be updated',
                  },
                },
                already_processed: {
                  summary: 'Draft is already processed',
                  value: { code: 3417, message: 'Payment draft is already processed' },
                },
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorWithIdSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        payment_draft_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        payment_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    validator('json', UpdateDraftPaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
