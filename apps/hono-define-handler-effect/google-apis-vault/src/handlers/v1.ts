import { Hono } from 'hono'
import {
  getV1MattersHandler,
  postV1MattersHandler,
  getV1MattersMatterIdHandler,
  putV1MattersMatterIdHandler,
  deleteV1MattersMatterIdHandler,
  getV1MattersMatterIdExportsHandler,
  postV1MattersMatterIdExportsHandler,
  getV1MattersMatterIdExportsExportIdHandler,
  deleteV1MattersMatterIdExportsExportIdHandler,
  getV1MattersMatterIdHoldsHandler,
  postV1MattersMatterIdHoldsHandler,
  getV1MattersMatterIdHoldsHoldIdHandler,
  putV1MattersMatterIdHoldsHoldIdHandler,
  deleteV1MattersMatterIdHoldsHoldIdHandler,
  getV1MattersMatterIdHoldsHoldIdAccountsHandler,
  postV1MattersMatterIdHoldsHoldIdAccountsHandler,
  deleteV1MattersMatterIdHoldsHoldIdAccountsAccountIdHandler,
  postV1MattersMatterIdHoldsHoldIdAddHeldAccountsHandler,
  postV1MattersMatterIdHoldsHoldIdRemoveHeldAccountsHandler,
  getV1MattersMatterIdSavedQueriesHandler,
  postV1MattersMatterIdSavedQueriesHandler,
  getV1MattersMatterIdSavedQueriesSavedQueryIdHandler,
  deleteV1MattersMatterIdSavedQueriesSavedQueryIdHandler,
  postV1MattersMatterIdAddPermissionsHandler,
  postV1MattersMatterIdCloseHandler,
  postV1MattersMatterIdCountHandler,
  postV1MattersMatterIdRemovePermissionsHandler,
  postV1MattersMatterIdReopenHandler,
  postV1MattersMatterIdUndeleteHandler,
  getV1NameHandler,
  deleteV1NameHandler,
  postV1NameCancelHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/matters',
    getV1MattersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/matters',
    postV1MattersHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/matters/:matterId',
    getV1MattersMatterIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/matters/:matterId',
    putV1MattersMatterIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/matters/:matterId',
    deleteV1MattersMatterIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/matters/:matterId/exports',
    getV1MattersMatterIdExportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/matters/:matterId/exports',
    postV1MattersMatterIdExportsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/matters/:matterId/exports/:exportId',
    getV1MattersMatterIdExportsExportIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/matters/:matterId/exports/:exportId',
    deleteV1MattersMatterIdExportsExportIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/matters/:matterId/holds',
    getV1MattersMatterIdHoldsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/matters/:matterId/holds',
    postV1MattersMatterIdHoldsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/matters/:matterId/holds/:holdId',
    getV1MattersMatterIdHoldsHoldIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/matters/:matterId/holds/:holdId',
    putV1MattersMatterIdHoldsHoldIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/matters/:matterId/holds/:holdId',
    deleteV1MattersMatterIdHoldsHoldIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/matters/:matterId/holds/:holdId/accounts',
    getV1MattersMatterIdHoldsHoldIdAccountsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/matters/:matterId/holds/:holdId/accounts',
    postV1MattersMatterIdHoldsHoldIdAccountsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/matters/:matterId/holds/:holdId/accounts/:accountId',
    deleteV1MattersMatterIdHoldsHoldIdAccountsAccountIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/matters/:matterId/holds/:holdId:addHeldAccounts',
    postV1MattersMatterIdHoldsHoldIdAddHeldAccountsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/matters/:matterId/holds/:holdId:removeHeldAccounts',
    postV1MattersMatterIdHoldsHoldIdRemoveHeldAccountsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/matters/:matterId/savedQueries',
    getV1MattersMatterIdSavedQueriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/matters/:matterId/savedQueries',
    postV1MattersMatterIdSavedQueriesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/matters/:matterId/savedQueries/:savedQueryId',
    getV1MattersMatterIdSavedQueriesSavedQueryIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/matters/:matterId/savedQueries/:savedQueryId',
    deleteV1MattersMatterIdSavedQueriesSavedQueryIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/matters/:matterId:addPermissions',
    postV1MattersMatterIdAddPermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/matters/:matterId:close',
    postV1MattersMatterIdCloseHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/matters/:matterId:count',
    postV1MattersMatterIdCountHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/matters/:matterId:removePermissions',
    postV1MattersMatterIdRemovePermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/matters/:matterId:reopen',
    postV1MattersMatterIdReopenHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/matters/:matterId:undelete',
    postV1MattersMatterIdUndeleteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:name',
    deleteV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:cancel',
    postV1NameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
