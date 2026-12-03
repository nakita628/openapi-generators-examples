import { Hono } from 'hono'
import {
  getEventIntegrationsHandler,
  postEventIntegrationsHandler,
  getEventIntegrationsNameHandler,
  deleteEventIntegrationsNameHandler,
  patchEventIntegrationsNameHandler,
  getEventIntegrationsNameAssociationsHandler,
} from '../routes'

export const eventIntegrationsHandler = new Hono()
  .get(
    '/eventIntegrations',
    getEventIntegrationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eventIntegrations',
    postEventIntegrationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eventIntegrations/:Name',
    getEventIntegrationsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/eventIntegrations/:Name',
    deleteEventIntegrationsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/eventIntegrations/:Name',
    patchEventIntegrationsNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eventIntegrations/:Name/associations',
    getEventIntegrationsNameAssociationsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
