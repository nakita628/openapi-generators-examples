import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort_by: Type.Optional(
          Type.Union(
            [
              Type.Literal('name:asc'),
              Type.Literal('name:desc'),
              Type.Literal('routes:asc'),
              Type.Literal('routes:desc'),
              Type.Literal('created_at:asc'),
              Type.Literal('created_at:desc'),
            ],
            { default: 'name:asc' },
          ),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/event_orchestrations',
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ orchestration: OrchestrationSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ orchestration: OrchestrationSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/event_orchestrations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/:id/integrations',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/event_orchestrations/:id/integrations',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        integration: Type.Object({
          label: Type.String({ description: 'Name of the Integration.' }),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/:id/integrations/:integration_id',
    tbValidator('param', Type.Object({ id: Type.String(), integration_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/:id/integrations/:integration_id',
    tbValidator('param', Type.Object({ id: Type.String(), integration_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        integration: Type.Object({
          label: Type.String({ description: 'Name of the Integration.' }),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/event_orchestrations/:id/integrations/:integration_id',
    tbValidator('param', Type.Object({ id: Type.String(), integration_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/event_orchestrations/:id/integrations/migration',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        source_id: Type.String({
          description:
            "The ID of the Event Orchestration you'll be moving the Integration away from",
        }),
        source_type: Type.Literal('orchestration', {
          description: 'The type of of the `source_id` object',
        }),
        integration_id: Type.String({ description: "The ID of the Integration you'll be moving" }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/:id/global',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/:id/global',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator('json', OrchestrationGlobalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/:id/router',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/:id/router',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator('json', OrchestrationRouterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/:id/unrouted',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/:id/unrouted',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator('json', OrchestrationUnroutedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/services/:service_id',
    tbValidator('param', Type.Object({ service_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ 'include[]': Type.Optional(Type.Literal('migrated_metadata')) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/services/:service_id',
    tbValidator('param', Type.Object({ service_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator('json', ServiceOrchestrationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/services/:service_id/active',
    tbValidator('param', Type.Object({ service_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/services/:service_id/active',
    tbValidator('param', Type.Object({ service_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      OrchestrationPathServiceActiveResponseContentApplication1jsonSchemaResponse,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/:id/cache_variables',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/event_orchestrations/:id/cache_variables',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        cache_variable: Type.Union([
          OrchestrationCacheVariableRecentValueSchema,
          OrchestrationCacheVariableTriggerEventCountSchema,
          OrchestrationCacheVariableExternalDataSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/:id/cache_variables/:cache_variable_id',
    tbValidator('param', Type.Object({ id: Type.String(), cache_variable_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/:id/cache_variables/:cache_variable_id',
    tbValidator('param', Type.Object({ id: Type.String(), cache_variable_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        cache_variable: Type.Union([
          OrchestrationCacheVariableRecentValueSchema,
          OrchestrationCacheVariableTriggerEventCountSchema,
          OrchestrationCacheVariableExternalDataSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/event_orchestrations/:id/cache_variables/:cache_variable_id',
    tbValidator('param', Type.Object({ id: Type.String(), cache_variable_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/:id/cache_variables/:cache_variable_id/data',
    tbValidator('param', Type.Object({ id: Type.String(), cache_variable_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/:id/cache_variables/:cache_variable_id/data',
    tbValidator('param', Type.Object({ id: Type.String(), cache_variable_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf0Response,
        OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf1Response,
        OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf2Response,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/event_orchestrations/:id/cache_variables/:cache_variable_id/data',
    tbValidator('param', Type.Object({ id: Type.String(), cache_variable_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/services/:service_id/cache_variables',
    tbValidator('param', Type.Object({ service_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/event_orchestrations/services/:service_id/cache_variables',
    tbValidator('param', Type.Object({ service_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        cache_variable: Type.Union([
          OrchestrationCacheVariableRecentValueSchema,
          OrchestrationCacheVariableTriggerEventCountSchema,
          OrchestrationCacheVariableExternalDataSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/services/:service_id/cache_variables/:cache_variable_id',
    tbValidator(
      'param',
      Type.Object({ service_id: Type.String(), cache_variable_id: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/services/:service_id/cache_variables/:cache_variable_id',
    tbValidator(
      'param',
      Type.Object({ service_id: Type.String(), cache_variable_id: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        cache_variable: Type.Union([
          OrchestrationCacheVariableRecentValueSchema,
          OrchestrationCacheVariableTriggerEventCountSchema,
          OrchestrationCacheVariableExternalDataSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/event_orchestrations/services/:service_id/cache_variables/:cache_variable_id',
    tbValidator(
      'param',
      Type.Object({ service_id: Type.String(), cache_variable_id: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/services/:service_id/cache_variables/:cache_variable_id/data',
    tbValidator(
      'param',
      Type.Object({ service_id: Type.String(), cache_variable_id: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/services/:service_id/cache_variables/:cache_variable_id/data',
    tbValidator(
      'param',
      Type.Object({ service_id: Type.String(), cache_variable_id: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf0Response,
        OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf1Response,
        OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf2Response,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/event_orchestrations/services/:service_id/cache_variables/:cache_variable_id/data',
    tbValidator(
      'param',
      Type.Object({ service_id: Type.String(), cache_variable_id: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/:id/enablements',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/:id/enablements/:feature_name',
    tbValidator('param', Type.Object({ id: Type.String(), feature_name: Type.Literal('aiops') })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ enablement: FeatureEnablementSchema })),
    (c) => { throw new Error('Not implemented') },
  )
