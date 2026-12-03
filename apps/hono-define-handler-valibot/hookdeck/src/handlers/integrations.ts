import { Hono } from 'hono'
import {
  getIntegrationsHandler,
  postIntegrationsHandler,
  getIntegrationsIdHandler,
  putIntegrationsIdHandler,
  deleteIntegrationsIdHandler,
  putIntegrationsIdAttachSourceIdHandler,
  putIntegrationsIdDetachSourceIdHandler,
} from '../routes'

export const integrationsHandler = new Hono()
  .get(
    '/integrations',
    getIntegrationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/integrations',
    postIntegrationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/integrations/:id',
    getIntegrationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/integrations/:id',
    putIntegrationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/integrations/:id',
    deleteIntegrationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/integrations/:id/attach/:source_id',
    putIntegrationsIdAttachSourceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/integrations/:id/detach/:source_id',
    putIntegrationsIdDetachSourceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
