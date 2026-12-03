import { Hono } from 'hono'
import {
  getIntegrationsHandler,
  postIntegrationsCommerceHandler,
  getIntegrationsCommerceExternalBusinessIdHandler,
  deleteIntegrationsCommerceExternalBusinessIdHandler,
  patchIntegrationsCommerceExternalBusinessIdHandler,
  postIntegrationsLogsHandler,
  getIntegrationsIdHandler,
} from '../routes'

export const integrationsHandler = new Hono()
  .get(
    '/integrations',
    getIntegrationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/integrations/commerce',
    postIntegrationsCommerceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/integrations/commerce/:external_business_id',
    getIntegrationsCommerceExternalBusinessIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/integrations/commerce/:external_business_id',
    deleteIntegrationsCommerceExternalBusinessIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/integrations/commerce/:external_business_id',
    patchIntegrationsCommerceExternalBusinessIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/integrations/logs',
    postIntegrationsLogsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/integrations/:id',
    getIntegrationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
