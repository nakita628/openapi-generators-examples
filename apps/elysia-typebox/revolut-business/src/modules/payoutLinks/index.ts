import { Elysia, t } from 'elysia'
import {
  CreatePayoutLinkRequestSchema,
  CurrencySchema,
  ErrorSchema,
  PayoutLinkSchema,
  PayoutLinkAccountIdSchema,
  PayoutLinkAdditionalPropsSchema,
  PayoutLinkAmountSchema,
  PayoutLinkCounterpartyNameSchema,
  PayoutLinkExpiryDateSchema,
  PayoutLinkExpiryPeriodSchema,
  PayoutLinkInitialPropsSchema,
  PayoutLinkPayoutMethodsSchema,
  PayoutLinkReferenceSchema,
  PayoutLinkRequestIdSchema,
  PayoutLinkStateSchema,
  PayoutLinksSchema,
  PayoutMethodSchema,
  TransferReasonCodeSchema,
} from '../../components/schemas'
import { PayoutLinksModel } from './model'

export const payoutLinks = new Elysia()
  .model({
    CreatePayoutLinkRequest: CreatePayoutLinkRequestSchema,
    Currency: CurrencySchema,
    Error: ErrorSchema,
    PayoutLink: PayoutLinkSchema,
    PayoutLinkAccountId: PayoutLinkAccountIdSchema,
    PayoutLinkAdditionalProps: PayoutLinkAdditionalPropsSchema,
    PayoutLinkAmount: PayoutLinkAmountSchema,
    PayoutLinkCounterpartyName: PayoutLinkCounterpartyNameSchema,
    PayoutLinkExpiryDate: PayoutLinkExpiryDateSchema,
    PayoutLinkExpiryPeriod: PayoutLinkExpiryPeriodSchema,
    PayoutLinkInitialProps: PayoutLinkInitialPropsSchema,
    PayoutLinkPayoutMethods: PayoutLinkPayoutMethodsSchema,
    PayoutLinkReference: PayoutLinkReferenceSchema,
    PayoutLinkRequestId: PayoutLinkRequestIdSchema,
    PayoutLinkState: PayoutLinkStateSchema,
    PayoutLinks: PayoutLinksSchema,
    PayoutMethod: PayoutMethodSchema,
    TransferReasonCode: TransferReasonCodeSchema,
  })
  .get('/payout-links', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PayoutLinksModel.getPayoutLinksQuery,
    headers: PayoutLinksModel.getPayoutLinksHeaders,
    response: { 200: 'PayoutLinks', 403: 'Error', default: 'Error' },
    detail: {
      tags: ['Payout links'],
      summary: 'Retrieve a list of payout links',
      description:
        'Get all the links that you have created, or use the query parameters to filter the results.\n\nThe links are sorted by the `created_at` date in reverse chronological order.\n\nThe returned links are **paginated**. \nThe maximum number of payout links returned per page is specified by the `limit` parameter.\nTo get to the next page, make a new request and use the `created_at` date of the last payout link returned in the previous response.\n\n:::note\nThis feature is available in the UK, the EEA, AU, and SG.\n:::        \n\nFor more information, see the guides: [Send money via payout link](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payout-links).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payout links | Read | `payout-links:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'getPayoutLinks',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
  .post('/payout-links', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PayoutLinksModel.createPayoutLinkHeaders,
    body: 'CreatePayoutLinkRequest',
    response: { 201: 'PayoutLinkInitialProps', 400: 'Error', 403: 'Error', default: 'Error' },
    detail: {
      tags: ['Payout links'],
      summary: 'Create a payout link',
      description:
        "Create a payout link to send money even when you don't have the full banking details of the counterparty.  \nAfter you have created the link, send it to the recipient so that they can claim the payment.\n\n:::note\nThis feature is available in the UK, the EEA, AU, and SG.\n:::\n\nFor more information, see the guides: [Send money via payout link](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payout-links).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payout links | Write | `payout-links:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      operationId: 'createPayoutLink',
      security: [{ ApiKey: [] }, { AccessToken: ['PAY', 'WRITE'] }],
    },
  })
  .get('/payout-links/:payout_link_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PayoutLinksModel.getPayoutLinkParams,
    headers: PayoutLinksModel.getPayoutLinkHeaders,
    response: { 200: 'PayoutLink', 403: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Payout links'],
      summary: 'Retrieve a payout link',
      description:
        'Get the information about a specific link by its ID.\n\n:::note\nThis feature is available in the UK, the EEA, AU, and SG.\n:::\n\nFor more information, see the guides: [Send money via payout link](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payout-links).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payout links | Read | `payout-links:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'getPayoutLink',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
  .post('/payout-links/:payout_link_id/cancel', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PayoutLinksModel.cancelPayoutLinkParams,
    headers: PayoutLinksModel.cancelPayoutLinkHeaders,
    response: { 204: t.Void(), 403: 'Error', default: 'Error' },
    detail: {
      tags: ['Payout links'],
      summary: 'Cancel a payout link',
      description:
        "Cancel a payout link. You can only cancel a link that hasn't been claimed yet. \nA successful request does not get any content in response.\n\n:::note\nThis feature is available in the UK, the EEA, AU, and SG.\n:::\n\nFor more information, see the guides: [Send money via payout link](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payout-links).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payout links | Write | `payout-links:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      operationId: 'cancelPayoutLink',
      security: [{ ApiKey: [] }, { AccessToken: ['READ', 'WRITE'] }],
    },
  })
