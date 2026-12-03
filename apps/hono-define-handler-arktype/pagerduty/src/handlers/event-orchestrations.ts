import { Hono } from 'hono'
import {
  getEventOrchestrationsHandler,
  postEventOrchestrationsHandler,
  getEventOrchestrationsIdHandler,
  putEventOrchestrationsIdHandler,
  deleteEventOrchestrationsIdHandler,
  getEventOrchestrationsIdIntegrationsHandler,
  postEventOrchestrationsIdIntegrationsHandler,
  getEventOrchestrationsIdIntegrationsIntegrationIdHandler,
  putEventOrchestrationsIdIntegrationsIntegrationIdHandler,
  deleteEventOrchestrationsIdIntegrationsIntegrationIdHandler,
  postEventOrchestrationsIdIntegrationsMigrationHandler,
  getEventOrchestrationsIdGlobalHandler,
  putEventOrchestrationsIdGlobalHandler,
  getEventOrchestrationsIdRouterHandler,
  putEventOrchestrationsIdRouterHandler,
  getEventOrchestrationsIdUnroutedHandler,
  putEventOrchestrationsIdUnroutedHandler,
  getEventOrchestrationsServicesServiceIdHandler,
  putEventOrchestrationsServicesServiceIdHandler,
  getEventOrchestrationsServicesServiceIdActiveHandler,
  putEventOrchestrationsServicesServiceIdActiveHandler,
  getEventOrchestrationsIdCacheVariablesHandler,
  postEventOrchestrationsIdCacheVariablesHandler,
  getEventOrchestrationsIdCacheVariablesCacheVariableIdHandler,
  putEventOrchestrationsIdCacheVariablesCacheVariableIdHandler,
  deleteEventOrchestrationsIdCacheVariablesCacheVariableIdHandler,
  getEventOrchestrationsIdCacheVariablesCacheVariableIdDataHandler,
  putEventOrchestrationsIdCacheVariablesCacheVariableIdDataHandler,
  deleteEventOrchestrationsIdCacheVariablesCacheVariableIdDataHandler,
  getEventOrchestrationsServicesServiceIdCacheVariablesHandler,
  postEventOrchestrationsServicesServiceIdCacheVariablesHandler,
  getEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableIdHandler,
  putEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableIdHandler,
  deleteEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableIdHandler,
  getEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableIdDataHandler,
  putEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableIdDataHandler,
  deleteEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableIdDataHandler,
  getEventOrchestrationsIdEnablementsHandler,
  putEventOrchestrationsIdEnablementsFeatureNameHandler,
} from '../routes'

export const eventOrchestrationsHandler = new Hono()
  .get(
    '/event_orchestrations',
    getEventOrchestrationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/event_orchestrations',
    postEventOrchestrationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/event_orchestrations/:id',
    getEventOrchestrationsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/event_orchestrations/:id',
    putEventOrchestrationsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/event_orchestrations/:id',
    deleteEventOrchestrationsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/event_orchestrations/:id/integrations',
    getEventOrchestrationsIdIntegrationsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/event_orchestrations/:id/integrations',
    postEventOrchestrationsIdIntegrationsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/event_orchestrations/:id/integrations/:integration_id',
    getEventOrchestrationsIdIntegrationsIntegrationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/event_orchestrations/:id/integrations/:integration_id',
    putEventOrchestrationsIdIntegrationsIntegrationIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/event_orchestrations/:id/integrations/:integration_id',
    deleteEventOrchestrationsIdIntegrationsIntegrationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/event_orchestrations/:id/integrations/migration',
    postEventOrchestrationsIdIntegrationsMigrationHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/event_orchestrations/:id/global',
    getEventOrchestrationsIdGlobalHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/event_orchestrations/:id/global',
    putEventOrchestrationsIdGlobalHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/event_orchestrations/:id/router',
    getEventOrchestrationsIdRouterHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/event_orchestrations/:id/router',
    putEventOrchestrationsIdRouterHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/event_orchestrations/:id/unrouted',
    getEventOrchestrationsIdUnroutedHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/event_orchestrations/:id/unrouted',
    putEventOrchestrationsIdUnroutedHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/event_orchestrations/services/:service_id',
    getEventOrchestrationsServicesServiceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/event_orchestrations/services/:service_id',
    putEventOrchestrationsServicesServiceIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/event_orchestrations/services/:service_id/active',
    getEventOrchestrationsServicesServiceIdActiveHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/event_orchestrations/services/:service_id/active',
    putEventOrchestrationsServicesServiceIdActiveHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/event_orchestrations/:id/cache_variables',
    getEventOrchestrationsIdCacheVariablesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/event_orchestrations/:id/cache_variables',
    postEventOrchestrationsIdCacheVariablesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/event_orchestrations/:id/cache_variables/:cache_variable_id',
    getEventOrchestrationsIdCacheVariablesCacheVariableIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/event_orchestrations/:id/cache_variables/:cache_variable_id',
    putEventOrchestrationsIdCacheVariablesCacheVariableIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/event_orchestrations/:id/cache_variables/:cache_variable_id',
    deleteEventOrchestrationsIdCacheVariablesCacheVariableIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/event_orchestrations/:id/cache_variables/:cache_variable_id/data',
    getEventOrchestrationsIdCacheVariablesCacheVariableIdDataHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/event_orchestrations/:id/cache_variables/:cache_variable_id/data',
    putEventOrchestrationsIdCacheVariablesCacheVariableIdDataHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/event_orchestrations/:id/cache_variables/:cache_variable_id/data',
    deleteEventOrchestrationsIdCacheVariablesCacheVariableIdDataHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/event_orchestrations/services/:service_id/cache_variables',
    getEventOrchestrationsServicesServiceIdCacheVariablesHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/event_orchestrations/services/:service_id/cache_variables',
    postEventOrchestrationsServicesServiceIdCacheVariablesHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/event_orchestrations/services/:service_id/cache_variables/:cache_variable_id',
    getEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/event_orchestrations/services/:service_id/cache_variables/:cache_variable_id',
    putEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/event_orchestrations/services/:service_id/cache_variables/:cache_variable_id',
    deleteEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/event_orchestrations/services/:service_id/cache_variables/:cache_variable_id/data',
    getEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableIdDataHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/event_orchestrations/services/:service_id/cache_variables/:cache_variable_id/data',
    putEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableIdDataHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/event_orchestrations/services/:service_id/cache_variables/:cache_variable_id/data',
    deleteEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableIdDataHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/event_orchestrations/:id/enablements',
    getEventOrchestrationsIdEnablementsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/event_orchestrations/:id/enablements/:feature_name',
    putEventOrchestrationsIdEnablementsFeatureNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
