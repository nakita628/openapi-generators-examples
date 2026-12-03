import { Hono } from 'hono'
import {
  getIntegrationsIndexHandler,
  postIntegrationsIndexHandler,
  getIntegrationsIntegrationIdHandler,
  deleteIntegrationsIntegrationIdHandler,
  patchIntegrationsIntegrationIdHandler,
  getIntegrationsIntegrationIdActivateHandler,
} from '../routes'

export const integrationsHandler = new Hono()
  .get(
    '/integrations/',
    getIntegrationsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/integrations/',
    postIntegrationsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/integrations/:integration_id',
    getIntegrationsIntegrationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/integrations/:integration_id',
    deleteIntegrationsIntegrationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/integrations/:integration_id',
    patchIntegrationsIntegrationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/integrations/:integration_id/activate',
    getIntegrationsIntegrationIdActivateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
