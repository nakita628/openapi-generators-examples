import { Hono } from 'hono'
import {
  getV6DeploymentsHandler,
  getV6DeploymentsIdFilesHandler,
  getV6DeploymentsIdFilesFileIdHandler,
  deleteV6DomainsDomainHandler,
  getV6DomainsDomainConfigHandler,
} from '../routes'

export const v6Handler = new Hono()
  .get(
    '/v6/deployments',
    getV6DeploymentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v6/deployments/:id/files',
    getV6DeploymentsIdFilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v6/deployments/:id/files/:fileId',
    getV6DeploymentsIdFilesFileIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v6/domains/:domain',
    deleteV6DomainsDomainHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v6/domains/:domain/config',
    getV6DomainsDomainConfigHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
