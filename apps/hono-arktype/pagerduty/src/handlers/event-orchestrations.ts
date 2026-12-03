import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  OrchestrationSchema,
  OrchestrationCacheVariableTriggerEventCountSchema,
  OrchestrationCacheVariableRecentValueSchema,
  OrchestrationCacheVariableExternalDataSchema,
  OrchestrationGlobalSchema,
  OrchestrationRouterSchema,
  OrchestrationUnroutedSchema,
  ServiceOrchestrationSchema,
  FeatureEnablementSchema,
} from '../components'

export const eventOrchestrationsHandler = new Hono()
  .get(
    '/event_orchestrations',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort_by?':
          "'name:asc' | 'name:desc' | 'routes:asc' | 'routes:desc' | 'created_at:asc' | 'created_at:desc'",
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/event_orchestrations',
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', type({ orchestration: OrchestrationSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', type({ orchestration: OrchestrationSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/event_orchestrations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/:id/integrations',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/event_orchestrations/:id/integrations',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({ integration: type({ label: type('string').describe('Name of the Integration.') }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/:id/integrations/:integration_id',
    sValidator('param', type({ id: 'string', integration_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/:id/integrations/:integration_id',
    sValidator('param', type({ id: 'string', integration_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({ integration: type({ label: type('string').describe('Name of the Integration.') }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/event_orchestrations/:id/integrations/:integration_id',
    sValidator('param', type({ id: 'string', integration_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/event_orchestrations/:id/integrations/migration',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        source_id: type('string').describe(
          "The ID of the Event Orchestration you'll be moving the Integration away from",
        ),
        source_type: type("'orchestration'").describe('The type of of the `source_id` object'),
        integration_id: type('string').describe("The ID of the Integration you'll be moving"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/:id/global',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/:id/global',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', OrchestrationGlobalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/:id/router',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/:id/router',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', OrchestrationRouterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/:id/unrouted',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/:id/unrouted',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', OrchestrationUnroutedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/services/:service_id',
    sValidator('param', type({ service_id: 'string' })),
    sValidator('query', type({ 'include[]?': "'migrated_metadata'" })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/services/:service_id',
    sValidator('param', type({ service_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', ServiceOrchestrationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/services/:service_id/active',
    sValidator('param', type({ service_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/services/:service_id/active',
    sValidator('param', type({ service_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', OrchestrationPathServiceActiveResponseContentApplication1jsonSchemaResponse),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/:id/cache_variables',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/event_orchestrations/:id/cache_variables',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        cache_variable: type(
          type(OrchestrationCacheVariableRecentValueSchema).or(
            OrchestrationCacheVariableTriggerEventCountSchema,
          ),
        ).or(OrchestrationCacheVariableExternalDataSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/:id/cache_variables/:cache_variable_id',
    sValidator('param', type({ id: 'string', cache_variable_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/:id/cache_variables/:cache_variable_id',
    sValidator('param', type({ id: 'string', cache_variable_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        cache_variable: type(
          type(OrchestrationCacheVariableRecentValueSchema).or(
            OrchestrationCacheVariableTriggerEventCountSchema,
          ),
        ).or(OrchestrationCacheVariableExternalDataSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/event_orchestrations/:id/cache_variables/:cache_variable_id',
    sValidator('param', type({ id: 'string', cache_variable_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/:id/cache_variables/:cache_variable_id/data',
    sValidator('param', type({ id: 'string', cache_variable_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/:id/cache_variables/:cache_variable_id/data',
    sValidator('param', type({ id: 'string', cache_variable_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type(
        type(
          OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf0Response,
        ).or(OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf1Response),
      ).or(OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf2Response),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/event_orchestrations/:id/cache_variables/:cache_variable_id/data',
    sValidator('param', type({ id: 'string', cache_variable_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/services/:service_id/cache_variables',
    sValidator('param', type({ service_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/event_orchestrations/services/:service_id/cache_variables',
    sValidator('param', type({ service_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        cache_variable: type(
          type(OrchestrationCacheVariableRecentValueSchema).or(
            OrchestrationCacheVariableTriggerEventCountSchema,
          ),
        ).or(OrchestrationCacheVariableExternalDataSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/services/:service_id/cache_variables/:cache_variable_id',
    sValidator('param', type({ service_id: 'string', cache_variable_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/services/:service_id/cache_variables/:cache_variable_id',
    sValidator('param', type({ service_id: 'string', cache_variable_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        cache_variable: type(
          type(OrchestrationCacheVariableRecentValueSchema).or(
            OrchestrationCacheVariableTriggerEventCountSchema,
          ),
        ).or(OrchestrationCacheVariableExternalDataSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/event_orchestrations/services/:service_id/cache_variables/:cache_variable_id',
    sValidator('param', type({ service_id: 'string', cache_variable_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/services/:service_id/cache_variables/:cache_variable_id/data',
    sValidator('param', type({ service_id: 'string', cache_variable_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/services/:service_id/cache_variables/:cache_variable_id/data',
    sValidator('param', type({ service_id: 'string', cache_variable_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type(
        type(
          OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf0Response,
        ).or(OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf1Response),
      ).or(OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf2Response),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/event_orchestrations/services/:service_id/cache_variables/:cache_variable_id/data',
    sValidator('param', type({ service_id: 'string', cache_variable_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/:id/enablements',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/:id/enablements/:feature_name',
    sValidator('param', type({ id: 'string', feature_name: "'aiops'" })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', type({ enablement: FeatureEnablementSchema })),
    (c) => { throw new Error('Not implemented') },
  )
