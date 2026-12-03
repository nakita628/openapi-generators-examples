import { Hono } from 'hono'
import {
  getDataIntegrationsHandler,
  postDataIntegrationsHandler,
  getDataIntegrationsIdentifierHandler,
  deleteDataIntegrationsIdentifierHandler,
  patchDataIntegrationsIdentifierHandler,
  getDataIntegrationsIdentifierAssociationsHandler,
} from '../routes'

export const dataIntegrationsHandler = new Hono()
  .get(
    '/dataIntegrations',
    getDataIntegrationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dataIntegrations',
    postDataIntegrationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dataIntegrations/:Identifier',
    getDataIntegrationsIdentifierHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dataIntegrations/:Identifier',
    deleteDataIntegrationsIdentifierHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dataIntegrations/:Identifier',
    patchDataIntegrationsIdentifierHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dataIntegrations/:Identifier/associations',
    getDataIntegrationsIdentifierAssociationsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
