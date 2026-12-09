import { Hono } from 'hono'
import {
  getV2AccountsHandler,
  getV2AccountsIcanHandler,
  putV2AccountsIcanHandler,
  putV2AccountsIcanInternationaldetailsHandler,
  getV2ActivitiesHandler,
  getV2PaymentrequestsPaymentRequestCodePaymentsHandler,
  getV2PaymentrequestsPaymentRequestCodeReportsHandler,
  getV2PaymentrequestsSentHandler,
  getV2PaymentrequestsPaymentRequestCodePublicHandler,
  getV2FxRateHandler,
  getV2LimitsHandler,
  getV2WebhooksWebhookIdEventsEventTestHandler,
  getV2WebhooksHandler,
  getV2BatchesBatchUuidNewpayeesHandler,
  getV2PaymentsPaymentUuidHandler,
  getV2BatchesBatchUuidInternationaltransfersHandler,
  postV2BatchesBatchUuidInternationaltransfersHandler,
  deleteV2BatchesBatchUuidInternationaltransfersItemUuidHandler,
  getV2UsersUserIdAddressHandler,
  getV2ServicesHandler,
  putV2PaymentrequestsPaymentRequestCodeStatusHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/accounts',
    getV2AccountsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/accounts/:ican',
    getV2AccountsIcanHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/accounts/:ican',
    putV2AccountsIcanHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/accounts/:ican/internationaldetails',
    putV2AccountsIcanInternationaldetailsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/activities',
    getV2ActivitiesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/paymentrequests/:paymentRequestCode/payments',
    getV2PaymentrequestsPaymentRequestCodePaymentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/paymentrequests/:paymentRequestCode/reports',
    getV2PaymentrequestsPaymentRequestCodeReportsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/paymentrequests/sent',
    getV2PaymentrequestsSentHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/paymentrequests/:paymentRequestCode/public',
    getV2PaymentrequestsPaymentRequestCodePublicHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/fx/rate',
    getV2FxRateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/limits',
    getV2LimitsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/webhooks/:webhookId/events/:event/test',
    getV2WebhooksWebhookIdEventsEventTestHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/webhooks',
    getV2WebhooksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/batches/:batchUuid/newpayees',
    getV2BatchesBatchUuidNewpayeesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/payments/:paymentUuid',
    getV2PaymentsPaymentUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/batches/:batchUuid/internationaltransfers',
    getV2BatchesBatchUuidInternationaltransfersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/batches/:batchUuid/internationaltransfers',
    postV2BatchesBatchUuidInternationaltransfersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/batches/:batchUuid/internationaltransfers/:itemUuid',
    deleteV2BatchesBatchUuidInternationaltransfersItemUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/users/:userId/address',
    getV2UsersUserIdAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/services',
    getV2ServicesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/paymentrequests/:paymentRequestCode/status',
    putV2PaymentrequestsPaymentRequestCodeStatusHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
