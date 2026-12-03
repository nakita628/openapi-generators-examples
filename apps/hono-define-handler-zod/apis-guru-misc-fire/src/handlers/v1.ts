import { Hono } from 'hono'
import {
  getV1AccountsHandler,
  postV1AccountsHandler,
  getV1AccountsIcanHandler,
  getV1AccountsIcanTransactionsHandler,
  getV1AccountsIcanTransactionsFilterHandler,
  postV1AppsHandler,
  postV1AppsAccesstokensHandler,
  getV1AspspsHandler,
  getV1BatchesHandler,
  postV1BatchesHandler,
  getV1BatchesBatchUuidHandler,
  putV1BatchesBatchUuidHandler,
  deleteV1BatchesBatchUuidHandler,
  getV1BatchesBatchUuidApprovalsHandler,
  getV1BatchesBatchUuidBanktransfersHandler,
  postV1BatchesBatchUuidBanktransfersHandler,
  deleteV1BatchesBatchUuidBanktransfersItemUuidHandler,
  getV1BatchesBatchUuidInternaltransfersHandler,
  postV1BatchesBatchUuidInternaltransfersHandler,
  deleteV1BatchesBatchUuidInternaltransfersItemUuidHandler,
  getV1CardsHandler,
  postV1CardsHandler,
  postV1CardsCardIdBlockHandler,
  getV1CardsCardIdTransactionsHandler,
  postV1CardsCardIdUnblockHandler,
  getV1DirectdebitsHandler,
  getV1DirectdebitsDirectDebitUuidHandler,
  postV1DirectdebitsDirectDebitUuidRejectHandler,
  getV1MandatesHandler,
  getV1MandatesMandateUuidHandler,
  postV1MandatesMandateUuidHandler,
  postV1MandatesMandateUuidActivateHandler,
  postV1MandatesMandateUuidCancelHandler,
  getV1PayeesHandler,
  postV1PaymentrequestsHandler,
  getV1PaymentsPaymentUuidHandler,
  getV1UserUserIdHandler,
  getV1UsersHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/accounts',
    getV1AccountsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/accounts',
    postV1AccountsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/:ican',
    getV1AccountsIcanHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/:ican/transactions',
    getV1AccountsIcanTransactionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/:ican/transactions/filter',
    getV1AccountsIcanTransactionsFilterHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/apps',
    postV1AppsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/apps/accesstokens',
    postV1AppsAccesstokensHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/aspsps',
    getV1AspspsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/batches',
    getV1BatchesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/batches',
    postV1BatchesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/batches/:batchUuid',
    getV1BatchesBatchUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/batches/:batchUuid',
    putV1BatchesBatchUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/batches/:batchUuid',
    deleteV1BatchesBatchUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/batches/:batchUuid/approvals',
    getV1BatchesBatchUuidApprovalsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/batches/:batchUuid/banktransfers',
    getV1BatchesBatchUuidBanktransfersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/batches/:batchUuid/banktransfers',
    postV1BatchesBatchUuidBanktransfersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/batches/:batchUuid/banktransfers/:itemUuid',
    deleteV1BatchesBatchUuidBanktransfersItemUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/batches/:batchUuid/internaltransfers',
    getV1BatchesBatchUuidInternaltransfersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/batches/:batchUuid/internaltransfers',
    postV1BatchesBatchUuidInternaltransfersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/batches/:batchUuid/internaltransfers/:itemUuid',
    deleteV1BatchesBatchUuidInternaltransfersItemUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/cards',
    getV1CardsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/cards',
    postV1CardsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/cards/:cardId/block',
    postV1CardsCardIdBlockHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/cards/:cardId/transactions',
    getV1CardsCardIdTransactionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/cards/:cardId/unblock',
    postV1CardsCardIdUnblockHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/directdebits',
    getV1DirectdebitsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/directdebits/:directDebitUuid',
    getV1DirectdebitsDirectDebitUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/directdebits/:directDebitUuid/reject',
    postV1DirectdebitsDirectDebitUuidRejectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/mandates',
    getV1MandatesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/mandates/:mandateUuid',
    getV1MandatesMandateUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/mandates/:mandateUuid',
    postV1MandatesMandateUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/mandates/:mandateUuid/activate',
    postV1MandatesMandateUuidActivateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/mandates/:mandateUuid/cancel',
    postV1MandatesMandateUuidCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/payees',
    getV1PayeesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/paymentrequests',
    postV1PaymentrequestsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/payments/:paymentUuid',
    getV1PaymentsPaymentUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/user/:userId',
    getV1UserUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/users',
    getV1UsersHandler(async (c) => { throw new Error('Not implemented') }),
  )
