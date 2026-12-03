import { Hono } from 'hono'
import {
  getEnterpriseConnectionsHandler,
  postEnterpriseConnectionsHandler,
  getEnterpriseConnectionsEnterpriseConnectionIdHandler,
  deleteEnterpriseConnectionsEnterpriseConnectionIdHandler,
  patchEnterpriseConnectionsEnterpriseConnectionIdHandler,
  getEnterpriseConnectionsEnterpriseConnectionIdTestRunsHandler,
  postEnterpriseConnectionsEnterpriseConnectionIdTestRunsHandler,
} from '../routes'

export const enterpriseConnectionsHandler = new Hono()
  .get(
    '/enterprise_connections',
    getEnterpriseConnectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/enterprise_connections',
    postEnterpriseConnectionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enterprise_connections/:enterprise_connection_id',
    getEnterpriseConnectionsEnterpriseConnectionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/enterprise_connections/:enterprise_connection_id',
    deleteEnterpriseConnectionsEnterpriseConnectionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/enterprise_connections/:enterprise_connection_id',
    patchEnterpriseConnectionsEnterpriseConnectionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enterprise_connections/:enterprise_connection_id/test_runs',
    getEnterpriseConnectionsEnterpriseConnectionIdTestRunsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/enterprise_connections/:enterprise_connection_id/test_runs',
    postEnterpriseConnectionsEnterpriseConnectionIdTestRunsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
