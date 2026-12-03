import { Elysia, t } from 'elysia'
import {
  CollectionResponseSmtpApiTokenViewForwardPagingSchema,
  EmailSendStatusViewSchema,
  EventIdViewSchema,
  ForwardPagingSchema,
  NextPageSchema,
  PublicSingleSendEmailSchema,
  PublicSingleSendRequestEggSchema,
  SmtpApiTokenRequestEggSchema,
  SmtpApiTokenViewSchema,
} from '../../components/schemas'
import { MarketingModel } from './model'

export const marketing = new Elysia()
  .model({
    CollectionResponseSmtpApiTokenViewForwardPaging:
      CollectionResponseSmtpApiTokenViewForwardPagingSchema,
    EmailSendStatusView: EmailSendStatusViewSchema,
    EventIdView: EventIdViewSchema,
    ForwardPaging: ForwardPagingSchema,
    NextPage: NextPageSchema,
    PublicSingleSendEmail: PublicSingleSendEmailSchema,
    PublicSingleSendRequestEgg: PublicSingleSendRequestEggSchema,
    SmtpApiTokenRequestEgg: SmtpApiTokenRequestEggSchema,
    SmtpApiTokenView: SmtpApiTokenViewSchema,
  })
  .post('/marketing/transactional/2026-09/single-email/send', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PublicSingleSendRequestEgg',
    response: { 200: 'EmailSendStatusView', default: t.Void() },
    detail: {
      tags: ['Send transactional email'],
      summary: 'Send a single send transactional email asynchronously.',
      description:
        'Asynchronously send a transactional email. Returns the status of the email send with a statusId that can be used to continuously query for the status using the Email Send Status API.',
      operationId: 'post-/marketing/transactional/2026-09/single-email/send_sendEmail',
      security: [{ oauth2: ['transactional-email'] }],
    },
  })
  .get('/marketing/transactional/2026-09/smtp-tokens', ({ query }) => { throw new Error('Not implemented') }, {
    query: MarketingModel.getMarketingTransactional202609SmtpTokensGetTokensPageQuery,
    response: { 200: 'CollectionResponseSmtpApiTokenViewForwardPaging', default: t.Void() },
    detail: {
      tags: ['SMTP Tokens'],
      summary: 'Query SMTP API tokens by campaign name or an emailCampaignId.',
      description:
        'Query multiple SMTP API tokens by campaign name or a single token by emailCampaignId.',
      operationId: 'get-/marketing/transactional/2026-09/smtp-tokens_getTokensPage',
      security: [{ oauth2: ['transactional-email'] }],
    },
  })
  .post('/marketing/transactional/2026-09/smtp-tokens', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SmtpApiTokenRequestEgg',
    response: { 201: 'SmtpApiTokenView', default: t.Void() },
    detail: {
      tags: ['SMTP Tokens'],
      summary: 'Create a SMTP API token.',
      description: 'Create a SMTP API token.',
      operationId: 'post-/marketing/transactional/2026-09/smtp-tokens_createToken',
      security: [{ oauth2: ['transactional-email'] }],
    },
  })
  .get('/marketing/transactional/2026-09/smtp-tokens/:tokenId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.getMarketingTransactional202609SmtpTokensTokenIdGetTokenByIdParams,
    response: { 200: 'SmtpApiTokenView', default: t.Void() },
    detail: {
      tags: ['SMTP Tokens'],
      summary: 'Query a single token by ID.',
      description: 'Query a single token by ID.',
      operationId: 'get-/marketing/transactional/2026-09/smtp-tokens/{tokenId}_getTokenById',
      security: [{ oauth2: ['transactional-email'] }],
    },
  })
  .delete('/marketing/transactional/2026-09/smtp-tokens/:tokenId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.deleteMarketingTransactional202609SmtpTokensTokenIdArchiveTokenParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['SMTP Tokens'],
      summary: 'Delete a single token by ID.',
      description: 'Delete a single token by ID.',
      operationId: 'delete-/marketing/transactional/2026-09/smtp-tokens/{tokenId}_archiveToken',
      security: [{ oauth2: ['transactional-email'] }],
    },
  })
  .post(
    '/marketing/transactional/2026-09/smtp-tokens/:tokenId/password-reset',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        MarketingModel.postMarketingTransactional202609SmtpTokensTokenIdPasswordResetResetPasswordParams,
      response: { 200: 'SmtpApiTokenView', default: t.Void() },
      detail: {
        tags: ['SMTP Tokens'],
        summary: 'Reset the password of an existing token.',
        description:
          'Allows the creation of a replacement password for a given token. Once the password is successfully reset, the old password for the token will be invalid.',
        operationId:
          'post-/marketing/transactional/2026-09/smtp-tokens/{tokenId}/password-reset_resetPassword',
        security: [{ oauth2: ['transactional-email'] }],
      },
    },
  )
