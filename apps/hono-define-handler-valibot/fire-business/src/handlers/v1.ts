import { Hono } from 'hono'
import {
  postV1AppsAccesstokensHandler,
  getV1AccountsHandler,
  postV1AccountsHandler,
  getV1AccountsIcanHandler,
  getV1CardsHandler,
  postV1CardsHandler,
  getV1MeCardsCardIdTransactionsHandler,
  postV1MeCardsCardIdBlockHandler,
  postV1MeCardsCardIdUnblockHandler,
  postV1PaymentrequestsHandler,
  getV1PaymentrequestsPaymentRequestCodeHandler,
  getV1AspspsHandler,
  getV1UsersHandler,
  getV1UsersUserIdHandler,
  getV1AppsHandler,
  postV1AppsHandler,
  getV1AppsApplicationIdPermissionsHandler,
  getV1AppsPermissionsHandler,
  getV1PayeesHandler,
  getV1PayeesPayeeIdHandler,
  getV1PayeesPayeeIdTransactionsHandler,
  getV1DirectdebitsHandler,
  getV1DirectdebitsDirectDebitUuidHandler,
  postV1DirectdebitsDirectDebitUuidRejectHandler,
  getV1MandatesHandler,
  getV1MandatesMandateUuidHandler,
  putV1MandatesMandateUuidHandler,
  postV1MandatesMandateUuidCancelHandler,
  postV1MandatesMandateUuidActivateHandler,
  getV1BatchesHandler,
  postV1BatchesHandler,
  getV1BatchesBatchUuidInternaltransfersHandler,
  postV1BatchesBatchUuidInternaltransfersHandler,
  getV1BatchesBatchUuidBanktransfersHandler,
  postV1BatchesBatchUuidBanktransfersHandler,
  deleteV1BatchesBatchUuidInternaltransfersItemUuidHandler,
  deleteV1BatchesBatchUuidBanktransfersItemUuidHandler,
  getV1BatchesBatchUuidHandler,
  putV1BatchesBatchUuidHandler,
  deleteV1BatchesBatchUuidHandler,
  getV1BatchesBatchUuidApprovalsHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/apps/accesstokens',
    postV1AppsAccesstokensHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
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
    '/v1/cards',
    getV1CardsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/cards',
    postV1CardsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/me/cards/:cardId/transactions',
    getV1MeCardsCardIdTransactionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/me/cards/:cardId/block',
    postV1MeCardsCardIdBlockHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/me/cards/:cardId/unblock',
    postV1MeCardsCardIdUnblockHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/paymentrequests',
    postV1PaymentrequestsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/paymentrequests/:paymentRequestCode',
    getV1PaymentrequestsPaymentRequestCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/aspsps',
    getV1AspspsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/users',
    getV1UsersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/users/:userId',
    getV1UsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps',
    getV1AppsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/apps',
    postV1AppsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:applicationId/permissions',
    getV1AppsApplicationIdPermissionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/permissions',
    getV1AppsPermissionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/payees',
    getV1PayeesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/payees/:payeeId',
    getV1PayeesPayeeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/payees/:payeeId/transactions',
    getV1PayeesPayeeIdTransactionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
  .put(
    '/v1/mandates/:mandateUuid',
    putV1MandatesMandateUuidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/mandates/:mandateUuid/cancel',
    postV1MandatesMandateUuidCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/mandates/:mandateUuid/activate',
    postV1MandatesMandateUuidActivateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
    '/v1/batches/:batchUuid/internaltransfers',
    getV1BatchesBatchUuidInternaltransfersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/batches/:batchUuid/internaltransfers',
    postV1BatchesBatchUuidInternaltransfersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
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
    '/v1/batches/:batchUuid/internaltransfers/:itemUuid',
    deleteV1BatchesBatchUuidInternaltransfersItemUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/batches/:batchUuid/banktransfers/:itemUuid',
    deleteV1BatchesBatchUuidBanktransfersItemUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
