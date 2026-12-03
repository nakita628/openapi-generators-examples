import { Elysia, t } from 'elysia'
import {
  AmountWithCurrencySchema,
  CreatePaymentDraftPaymentResponseSchema,
  CreatePaymentDraftRequestSchema,
  CreatePaymentDraftResponseSchema,
  CurrencySchema,
  ErrorWithIdSchema,
  PaymentDraftResponseSchema,
  PaymentDraftsResponseSchema,
  PaymentInfoSchema,
  PaymentOrderInfoSchema,
  PaymentReceiverSchema,
  PaymentRequestSchema,
  PaymentStateSchema,
  TransferReasonCodeSchema,
  UpdateDraftPaymentRequestSchema,
  UpdatePaymentDraftRequestSchema,
} from '../../components/schemas'
import { PaymentDraftsModel } from './model'

export const paymentDrafts = new Elysia()
  .model({
    AmountWithCurrency: AmountWithCurrencySchema,
    CreatePaymentDraftPaymentResponse: CreatePaymentDraftPaymentResponseSchema,
    CreatePaymentDraftRequest: CreatePaymentDraftRequestSchema,
    CreatePaymentDraftResponse: CreatePaymentDraftResponseSchema,
    Currency: CurrencySchema,
    ErrorWithId: ErrorWithIdSchema,
    PaymentDraftResponse: PaymentDraftResponseSchema,
    PaymentDraftsResponse: PaymentDraftsResponseSchema,
    PaymentInfo: PaymentInfoSchema,
    PaymentOrderInfo: PaymentOrderInfoSchema,
    PaymentReceiver: PaymentReceiverSchema,
    PaymentRequest: PaymentRequestSchema,
    PaymentState: PaymentStateSchema,
    TransferReasonCode: TransferReasonCodeSchema,
    UpdateDraftPaymentRequest: UpdateDraftPaymentRequestSchema,
    UpdatePaymentDraftRequest: UpdatePaymentDraftRequestSchema,
  })
  .get('/payment-drafts', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PaymentDraftsModel.getPaymentDraftsQuery,
    headers: PaymentDraftsModel.getPaymentDraftsHeaders,
    response: { 200: 'PaymentDraftsResponse', default: 'ErrorWithId' },
    detail: {
      tags: ['Payment drafts'],
      summary: 'Retrieve a list of payment drafts',
      description:
        "Get the list of payment drafts that haven't been [sent for processing](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts#send-drafts-for-processing).\n\nBy default, only payment drafts created with the API (including [Draft payment](https://developer.revolut.com/docs/api/open-banking#tag-draft-payment) endpoints) are returned. To retrieve drafts from other sources, use the `source` parameter.\n\nThe response lists the drafts with their details, such as the number of payments included in the draft, but not the payment details.\n\nFor more information, see the guides: [Payment drafts](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payment drafts | Read | `payment-drafts:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      operationId: 'getPaymentDrafts',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
  .post('/payment-drafts', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PaymentDraftsModel.createPaymentDraftHeaders,
    body: 'CreatePaymentDraftRequest',
    response: {
      201: 'CreatePaymentDraftResponse',
      204: t.Void(),
      400: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Payment drafts'],
      summary: 'Create a payment draft',
      description:
        "Create a payment draft.\n\nWhen you create a payment draft, it stays a draft until you [send it for processing as payment](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts#send-drafts-for-processing) in the [Revolut Business app](https://business.revolut.com/).\n\nUntil then, you can [delete](https://developer.revolut.com/docs/api/business#delete-payment-draft) the draft if you no longer wish to proceed with it.\n\n:::note\nIf you or the payment you're making is subject to an [approval process](https://help.revolut.com/business/help/managing-my-business/users-and-employees/how-can-i-set-payment-approval-rules/), when you send the draft for processing, the payment goes into the `Pending review` state.\nBefore it can be processed, the business owner, administrator, or another team member designated as an approver must approve it in the Revolut Business app.\n:::\n\nFor more information on use cases and other details, see the guides: [Payment drafts](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payment drafts | Write | `payment-drafts:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      operationId: 'createPaymentDraft',
      security: [{ ApiKey: [] }, { AccessToken: ['READ', 'WRITE'] }],
    },
  })
  .get('/payment-drafts/:payment_draft_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PaymentDraftsModel.getPaymentDraftParams,
    headers: PaymentDraftsModel.getPaymentDraftHeaders,
    response: { 200: 'PaymentDraftResponse', default: 'ErrorWithId' },
    detail: {
      tags: ['Payment drafts'],
      summary: 'Retrieve a payment draft',
      description:
        'Get the information about a specific payment draft by ID.\n\nReturns drafts created with the API or via the [Revolut Business app](https://business.revolut.com/).\n\nThe response lists the details of the payment(s) included in the draft, as well as the draft details.\n\nFor more information, see the guides: [Payment drafts](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payment drafts | Read | `payment-drafts:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'getPaymentDraft',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
  .delete('/payment-drafts/:payment_draft_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PaymentDraftsModel.deletePaymentDraftParams,
    headers: PaymentDraftsModel.deletePaymentDraftHeaders,
    response: { 204: t.Void(), default: 'ErrorWithId' },
    detail: {
      tags: ['Payment drafts'],
      summary: 'Delete a payment draft',
      description:
        "Delete a payment draft with the given ID.\n\nYou can delete a payment draft only if it hasn't been [sent for processing](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts#send-drafts-for-processing).\n\nFor more information, see the guides: [Payment drafts](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payment drafts | Write | `payment-drafts:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      operationId: 'deletePaymentDraft',
      security: [{ ApiKey: [] }, { AccessToken: ['READ', 'WRITE'] }],
    },
  })
  .patch('/payment-drafts/:payment_draft_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: PaymentDraftsModel.updatePaymentDraftParams,
    headers: PaymentDraftsModel.updatePaymentDraftHeaders,
    body: 'UpdatePaymentDraftRequest',
    response: {
      204: t.Void(),
      400: 'ErrorWithId',
      404: 'ErrorWithId',
      422: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Payment drafts'],
      summary: 'Update a payment draft',
      description:
        'Update the metadata of a payment draft (`title` and/or `schedule_for`).\n\n:::note\n- You can update drafts created with the API or via the Revolut Business app.\n- The `schedule_for` date must be in the future.\n:::\n\nAll fields are optional — omitting a field leaves it unchanged.\n\nFor more information, see the guides: [Payment drafts](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payment drafts | Write | `payment-drafts:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'updatePaymentDraft',
      security: [{ ApiKey: [] }, { AccessToken: ['READ', 'WRITE'] }],
    },
  })
  .post('/payment-drafts/:payment_draft_id/payments', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: PaymentDraftsModel.addPaymentDraftPaymentParams,
    headers: PaymentDraftsModel.addPaymentDraftPaymentHeaders,
    body: 'PaymentRequest',
    response: {
      201: 'CreatePaymentDraftPaymentResponse',
      400: 'ErrorWithId',
      404: 'ErrorWithId',
      422: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Payment drafts'],
      summary: 'Add a payment to a payment draft',
      description:
        'Add a new payment to an existing payment draft.\n\n:::note\nYou can add payments to drafts created with the API or via the Revolut Business app.\n:::\n\nThe payment uses the same shape as the payments in the [create payment draft](#create-payment-draft) request.\n\nFor more information, see the guides: [Payment drafts](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payment drafts | Write | `payment-drafts:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'addPaymentDraftPayment',
      security: [{ ApiKey: [] }, { AccessToken: ['READ', 'WRITE'] }],
    },
  })
  .delete('/payment-drafts/:payment_draft_id/payments/:payment_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PaymentDraftsModel.deletePaymentDraftPaymentParams,
    headers: PaymentDraftsModel.deletePaymentDraftPaymentHeaders,
    response: { 204: t.Void(), 404: 'ErrorWithId', 422: 'ErrorWithId', default: 'ErrorWithId' },
    detail: {
      tags: ['Payment drafts'],
      summary: 'Delete a payment from a payment draft',
      description:
        'Delete a single payment from a payment draft. Other payments in the draft are unaffected.\n\n:::note\nYou can delete payments from drafts created with the API or via the Revolut Business app.\n:::\n\nFor more information, see the guides: [Payment drafts](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payment drafts | Write | `payment-drafts:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'deletePaymentDraftPayment',
      security: [{ ApiKey: [] }, { AccessToken: ['READ', 'WRITE'] }],
    },
  })
  .patch(
    '/payment-drafts/:payment_draft_id/payments/:payment_id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: PaymentDraftsModel.updatePaymentDraftPaymentParams,
      headers: PaymentDraftsModel.updatePaymentDraftPaymentHeaders,
      body: 'UpdateDraftPaymentRequest',
      response: {
        204: t.Void(),
        400: 'ErrorWithId',
        404: 'ErrorWithId',
        422: 'ErrorWithId',
        default: 'ErrorWithId',
      },
      detail: {
        tags: ['Payment drafts'],
        summary: 'Update a payment in a payment draft',
        description:
          'Update the fields of a single payment within a payment draft.\n\n:::note\nYou can update payments in drafts created with the API or via the Revolut Business app.\n:::\n\nAll fields are optional — omit what should not change. Other payments in the draft are unaffected.\n\nFor more information, see the guides: [Payment drafts](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payment drafts | Write | `payment-drafts:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
        operationId: 'updatePaymentDraftPayment',
        security: [{ ApiKey: [] }, { AccessToken: ['READ', 'WRITE'] }],
      },
    },
  )
