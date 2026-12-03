import { Hono } from 'hono'
import {
  postV1AuthenticateHandler,
  getV1DeltasFundingsHandler,
  getV1DeltasPaymentsHandler,
  getV1FundingsFundingIdHandler,
  postV1LogoutHandler,
  postV1PasswordResetHandler,
  getV1PaymentChannelRulesHandler,
  getV1PaymentauditFundingsHandler,
  getV1PaymentauditPayoutStatisticsHandler,
  postV1PaymentsPaymentIdWithdrawHandler,
  getV1PayorLinksHandler,
  postV1PayorLinksHandler,
  getV1PayorsPayorIdHandler,
  postV1PayorsPayorIdApplicationsHandler,
  postV1PayorsPayorIdApplicationsApplicationIdKeysHandler,
  getV1PayorsPayorIdBrandingHandler,
  postV1PayorsPayorIdBrandingLogosHandler,
  postV1PayorsPayorIdReminderEmailsUpdateHandler,
  postV1SourceAccountsSourceAccountIdNotificationsHandler,
  getV1SupportedCountriesHandler,
  postV1ValidateHandler,
  getV1WebhooksHandler,
  postV1WebhooksHandler,
  getV1WebhooksWebhookIdHandler,
  postV1WebhooksWebhookIdHandler,
  postV1WebhooksWebhookIdPingHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/authenticate',
    postV1AuthenticateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/deltas/fundings',
    getV1DeltasFundingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/deltas/payments',
    getV1DeltasPaymentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/fundings/:fundingId',
    getV1FundingsFundingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/logout',
    postV1LogoutHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/password/reset',
    postV1PasswordResetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/paymentChannelRules',
    getV1PaymentChannelRulesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/paymentaudit/fundings',
    getV1PaymentauditFundingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/paymentaudit/payoutStatistics',
    getV1PaymentauditPayoutStatisticsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/payments/:paymentId/withdraw',
    postV1PaymentsPaymentIdWithdrawHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/payorLinks',
    getV1PayorLinksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/payorLinks',
    postV1PayorLinksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/payors/:payorId',
    getV1PayorsPayorIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/payors/:payorId/applications',
    postV1PayorsPayorIdApplicationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/payors/:payorId/applications/:applicationId/keys',
    postV1PayorsPayorIdApplicationsApplicationIdKeysHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/payors/:payorId/branding',
    getV1PayorsPayorIdBrandingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/payors/:payorId/branding/logos',
    postV1PayorsPayorIdBrandingLogosHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/payors/:payorId/reminderEmailsUpdate',
    postV1PayorsPayorIdReminderEmailsUpdateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sourceAccounts/:sourceAccountId/notifications',
    postV1SourceAccountsSourceAccountIdNotificationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/supportedCountries',
    getV1SupportedCountriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/validate',
    postV1ValidateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/webhooks',
    getV1WebhooksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/webhooks',
    postV1WebhooksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/webhooks/:webhookId',
    getV1WebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/webhooks/:webhookId',
    postV1WebhooksWebhookIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/webhooks/:webhookId/ping',
    postV1WebhooksWebhookIdPingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
