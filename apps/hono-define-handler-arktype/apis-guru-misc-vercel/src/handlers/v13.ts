import { Hono } from 'hono'
import {
  postV13DeploymentsHandler,
  getV13DeploymentsIdOrUrlHandler,
  deleteV13DeploymentsIdHandler,
} from '../routes'

export const v13Handler = new Hono()
  .post(
    '/v13/deployments',
    postV13DeploymentsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v13/deployments/:idOrUrl',
    getV13DeploymentsIdOrUrlHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v13/deployments/:id',
    deleteV13DeploymentsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
