import { Hono } from 'hono'
import {
  getPretargetingconfigsAccountIdHandler,
  postPretargetingconfigsAccountIdHandler,
  getPretargetingconfigsAccountIdConfigIdHandler,
  putPretargetingconfigsAccountIdConfigIdHandler,
  deletePretargetingconfigsAccountIdConfigIdHandler,
  patchPretargetingconfigsAccountIdConfigIdHandler,
} from '../routes'

export const pretargetingconfigsHandler = new Hono()
  .get(
    '/pretargetingconfigs/:accountId',
    getPretargetingconfigsAccountIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pretargetingconfigs/:accountId',
    postPretargetingconfigsAccountIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pretargetingconfigs/:accountId/:configId',
    getPretargetingconfigsAccountIdConfigIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/pretargetingconfigs/:accountId/:configId',
    putPretargetingconfigsAccountIdConfigIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/pretargetingconfigs/:accountId/:configId',
    deletePretargetingconfigsAccountIdConfigIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/pretargetingconfigs/:accountId/:configId',
    patchPretargetingconfigsAccountIdConfigIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
