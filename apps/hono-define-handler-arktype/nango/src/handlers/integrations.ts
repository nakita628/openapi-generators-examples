import { Hono } from 'hono'
import {
  getIntegrationsHandler,
  postIntegrationsHandler,
  postIntegrationsQuickstartHandler,
  getIntegrationsUniqueKeyHandler,
  deleteIntegrationsUniqueKeyHandler,
  patchIntegrationsUniqueKeyHandler,
  getIntegrationsUniqueKeyFunctionsHandler,
  getIntegrationsUniqueKeyFunctionsNameHandler,
  deleteIntegrationsUniqueKeyFunctionsNameHandler,
  getIntegrationsUniqueKeyFunctionsNameCodeHandler,
} from '../routes'

export const integrationsHandler = new Hono()
  .get(
    '/integrations',
    getIntegrationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/integrations',
    postIntegrationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/integrations/quickstart',
    postIntegrationsQuickstartHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/integrations/:uniqueKey',
    getIntegrationsUniqueKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/integrations/:uniqueKey',
    deleteIntegrationsUniqueKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/integrations/:uniqueKey',
    patchIntegrationsUniqueKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/integrations/:uniqueKey/functions',
    getIntegrationsUniqueKeyFunctionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/integrations/:uniqueKey/functions/:name',
    getIntegrationsUniqueKeyFunctionsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/integrations/:uniqueKey/functions/:name',
    deleteIntegrationsUniqueKeyFunctionsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/integrations/:uniqueKey/functions/:name/code',
    getIntegrationsUniqueKeyFunctionsNameCodeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
