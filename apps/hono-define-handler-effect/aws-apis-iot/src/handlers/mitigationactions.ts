import { Hono } from 'hono'
import {
  getMitigationactionsActionsActionNameHandler,
  postMitigationactionsActionsActionNameHandler,
  deleteMitigationactionsActionsActionNameHandler,
  patchMitigationactionsActionsActionNameHandler,
  getMitigationactionsActionsHandler,
} from '../routes'

export const mitigationactionsHandler = new Hono()
  .get(
    '/mitigationactions/actions/:actionName',
    getMitigationactionsActionsActionNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mitigationactions/actions/:actionName',
    postMitigationactionsActionsActionNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/mitigationactions/actions/:actionName',
    deleteMitigationactionsActionsActionNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/mitigationactions/actions/:actionName',
    patchMitigationactionsActionsActionNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mitigationactions/actions',
    getMitigationactionsActionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
