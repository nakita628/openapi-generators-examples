import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FeatureEnablementSchema,
  OrchestrationCacheVariableExternalDataSchema,
  OrchestrationCacheVariableRecentValueSchema,
  OrchestrationCacheVariableTriggerEventCountSchema,
  OrchestrationGlobalSchema,
  OrchestrationIntegrationSchema,
  OrchestrationRouterSchema,
  OrchestrationSchema,
  OrchestrationUnroutedSchema,
  OrchestrationWarningIneligibleSchema,
  OrchestrationWarningInvalidDataSchema,
  PaginationSchema,
  ServiceOrchestrationSchema,
} from '../components'

const t = initTRPC.create()

export const eventOrchestrationsRouter = t.router({
  getEventOrchestrations: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'sort_by?':
          "'name:asc' | 'name:desc' | 'routes:asc' | 'routes:desc' | 'created_at:asc' | 'created_at:desc'",
      }),
    )
    .output(
      type(PaginationSchema).and(
        type({
          'orchestrations?': type(
            type({
              'id?': type('string').describe('ID of the Orchestration.'),
              'self?': type('string.url').describe(
                'The API show URL at which the object is accessible',
              ),
              'name?': type('string').describe('Name of the Orchestration.'),
              'description?': type('string').describe(
                "A description of this Orchestration's purpose.",
              ),
              'team?': type({
                'id?': 'string',
                'type?': type('string').describe(
                  'A string that determines the schema of the object',
                ),
                'self?': type('string.url').describe(
                  'The API show URL at which the object is accessible',
                ),
              }).describe(
                'Reference to the team that owns the Orchestration. If none is specified, only admins have access.',
              ),
              'routes?': type('number.integer').describe(
                'Number of different Service Orchestration being routed to',
              ),
              'created_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('The date the Orchestration was created at.'),
              'created_by?': type({
                'id?': 'string',
                'type?': type('string').describe(
                  'A string that determines the schema of the object',
                ),
                'self?': type('string.url').describe(
                  'The API show URL at which the object is accessible',
                ),
              }).describe('Reference to the user that has created the Orchestration.'),
              'updated_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('The date the Orchestration was last updated.'),
              'updated_by?': type({
                'id?': 'string',
                'type?': type('string').describe(
                  'A string that determines the schema of the object',
                ),
                'self?': type('string.url').describe(
                  'The API show URL at which the object is accessible',
                ),
              }).describe('Reference to the user that has updated the Orchestration last.'),
              'version?': type('string').describe('Version of the Orchestration.'),
            }),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventOrchestrations: t.procedure
    .input(type({ orchestration: OrchestrationSchema }))
    .output(type({ 'orchestration?': OrchestrationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'orchestration?': OrchestrationSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsId: t.procedure
    .input(type({ id: 'string', orchestration: OrchestrationSchema }))
    .output(type({ 'orchestration?': OrchestrationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventOrchestrationsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEventOrchestrationsIdIntegrations: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({ 'integrations?': type(OrchestrationIntegrationSchema).array(), 'total?': 'unknown' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventOrchestrationsIdIntegrations: t.procedure
    .input(
      type({
        id: 'string',
        integration: type({ label: type('string').describe('Name of the Integration.') }),
      }),
    )
    .output(type({ 'integration?': OrchestrationIntegrationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsIdIntegrationsIntegrationId: t.procedure
    .input(type({ id: 'string', integration_id: 'string' }))
    .output(type({ 'integration?': OrchestrationIntegrationSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsIdIntegrationsIntegrationId: t.procedure
    .input(
      type({
        id: 'string',
        integration_id: 'string',
        integration: type({ label: type('string').describe('Name of the Integration.') }),
      }),
    )
    .output(type({ 'integration?': OrchestrationIntegrationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventOrchestrationsIdIntegrationsIntegrationId: t.procedure
    .input(type({ id: 'string', integration_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventOrchestrationsIdIntegrationsMigration: t.procedure
    .input(
      type({
        id: 'string',
        source_id: type('string').describe(
          "The ID of the Event Orchestration you'll be moving the Integration away from",
        ),
        source_type: type("'orchestration'").describe('The type of of the `source_id` object'),
        integration_id: type('string').describe("The ID of the Integration you'll be moving"),
      }),
    )
    .output(
      type({ 'integrations?': type(OrchestrationIntegrationSchema).array(), 'total?': 'unknown' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsIdGlobal: t.procedure
    .input(type({ id: 'string' }))
    .output(OrchestrationGlobalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsIdGlobal: t.procedure
    .input(type({ id: 'string', body: OrchestrationGlobalSchema }))
    .output(
      type(OrchestrationGlobalSchema).and(
        type({
          'warnings?': type(
            type(OrchestrationWarningIneligibleSchema).or(OrchestrationWarningInvalidDataSchema),
          ).array(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsIdRouter: t.procedure
    .input(type({ id: 'string' }))
    .output(OrchestrationRouterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsIdRouter: t.procedure
    .input(type({ id: 'string', body: OrchestrationRouterSchema }))
    .output(
      type(OrchestrationRouterSchema).and(
        type({
          'warnings?': type(OrchestrationWarningIneligibleSchema)
            .array()
            .describe(
              'List of applicable warnings messages for each rule using a feature not available on your account plan.',
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsIdUnrouted: t.procedure
    .input(type({ id: 'string' }))
    .output(OrchestrationUnroutedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsIdUnrouted: t.procedure
    .input(type({ id: 'string', body: OrchestrationUnroutedSchema }))
    .output(
      type(OrchestrationUnroutedSchema).and(
        type({
          'warnings?': type(OrchestrationWarningIneligibleSchema)
            .array()
            .describe(
              'List of applicable warnings messages for each rule using a feature not available on your account plan.',
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsServicesServiceId: t.procedure
    .input(type({ service_id: 'string', 'include[]?': "'migrated_metadata'" }))
    .output(ServiceOrchestrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsServicesServiceId: t.procedure
    .input(type({ service_id: 'string', body: ServiceOrchestrationSchema }))
    .output(
      type(ServiceOrchestrationSchema).and(
        type({
          'warnings?': type(
            type(OrchestrationWarningIneligibleSchema).or(OrchestrationWarningInvalidDataSchema),
          ).array(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsServicesServiceIdActive: t.procedure
    .input(type({ service_id: 'string' }))
    .output(
      type({ 'active?': type('boolean').describe('The status of the service orchestration.') }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsServicesServiceIdActive: t.procedure
    .input(
      type({
        service_id: 'string',
        body: OrchestrationPathServiceActiveResponseContentApplication1jsonSchemaResponse,
      }),
    )
    .output(
      type({ 'active?': type('boolean').describe('The status of the service orchestration.') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsIdCacheVariables: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        'cache_variables?': type(
          type(
            type(OrchestrationCacheVariableRecentValueSchema).or(
              OrchestrationCacheVariableTriggerEventCountSchema,
            ),
          ).or(OrchestrationCacheVariableExternalDataSchema),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventOrchestrationsIdCacheVariables: t.procedure
    .input(
      type({
        id: 'string',
        cache_variable: type(
          type(OrchestrationCacheVariableRecentValueSchema).or(
            OrchestrationCacheVariableTriggerEventCountSchema,
          ),
        ).or(OrchestrationCacheVariableExternalDataSchema),
      }),
    )
    .output(
      type({
        'cache_variable?': type(
          type(OrchestrationCacheVariableRecentValueSchema).or(
            OrchestrationCacheVariableTriggerEventCountSchema,
          ),
        ).or(OrchestrationCacheVariableExternalDataSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsIdCacheVariablesCacheVariableId: t.procedure
    .input(type({ id: 'string', cache_variable_id: 'string' }))
    .output(
      type({
        'cache_variable?': type(
          type(OrchestrationCacheVariableRecentValueSchema).or(
            OrchestrationCacheVariableTriggerEventCountSchema,
          ),
        ).or(OrchestrationCacheVariableExternalDataSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsIdCacheVariablesCacheVariableId: t.procedure
    .input(
      type({
        id: 'string',
        cache_variable_id: 'string',
        cache_variable: type(
          type(OrchestrationCacheVariableRecentValueSchema).or(
            OrchestrationCacheVariableTriggerEventCountSchema,
          ),
        ).or(OrchestrationCacheVariableExternalDataSchema),
      }),
    )
    .output(
      type({
        'cache_variable?': type(
          type(OrchestrationCacheVariableRecentValueSchema).or(
            OrchestrationCacheVariableTriggerEventCountSchema,
          ),
        ).or(OrchestrationCacheVariableExternalDataSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventOrchestrationsIdCacheVariablesCacheVariableId: t.procedure
    .input(type({ id: 'string', cache_variable_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsIdCacheVariablesCacheVariableIdData: t.procedure
    .input(type({ id: 'string', cache_variable_id: 'string' }))
    .output(
      type(
        type(
          type({
            cache_variable_data: type('string').describe(
              'The string value to set on an external data cache variable configured with `data_type: string`.',
            ),
            'updated_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date/time the cache variable data was last updated.'),
          }),
        ).or(
          type({
            cache_variable_data: type('number').describe(
              'The number value to set on an external data cache variable configured with `data_type: number`.',
            ),
            'updated_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date/time the cache variable data was last updated.'),
          }),
        ),
      ).or(
        type({
          cache_variable_data: type('boolean').describe(
            'The boolean value to set on an external data cache variable configured with `data_type: boolean`.',
          ),
          'updated_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The date/time the cache variable data was last updated.'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsIdCacheVariablesCacheVariableIdData: t.procedure
    .input(
      type({
        id: 'string',
        cache_variable_id: 'string',
        body: type(
          type(
            OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf0Response,
          ).or(
            OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf1Response,
          ),
        ).or(OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf2Response),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventOrchestrationsIdCacheVariablesCacheVariableIdData: t.procedure
    .input(type({ id: 'string', cache_variable_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsServicesServiceIdCacheVariables: t.procedure
    .input(type({ service_id: 'string' }))
    .output(
      type({
        'cache_variables?': type(
          type(
            type(OrchestrationCacheVariableRecentValueSchema).or(
              OrchestrationCacheVariableTriggerEventCountSchema,
            ),
          ).or(OrchestrationCacheVariableExternalDataSchema),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventOrchestrationsServicesServiceIdCacheVariables: t.procedure
    .input(
      type({
        service_id: 'string',
        cache_variable: type(
          type(OrchestrationCacheVariableRecentValueSchema).or(
            OrchestrationCacheVariableTriggerEventCountSchema,
          ),
        ).or(OrchestrationCacheVariableExternalDataSchema),
      }),
    )
    .output(
      type({
        'cache_variable?': type(
          type(OrchestrationCacheVariableRecentValueSchema).or(
            OrchestrationCacheVariableTriggerEventCountSchema,
          ),
        ).or(OrchestrationCacheVariableExternalDataSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableId: t.procedure
    .input(type({ service_id: 'string', cache_variable_id: 'string' }))
    .output(
      type({
        'cache_variable?': type(
          type(OrchestrationCacheVariableRecentValueSchema).or(
            OrchestrationCacheVariableTriggerEventCountSchema,
          ),
        ).or(OrchestrationCacheVariableExternalDataSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableId: t.procedure
    .input(
      type({
        service_id: 'string',
        cache_variable_id: 'string',
        cache_variable: type(
          type(OrchestrationCacheVariableRecentValueSchema).or(
            OrchestrationCacheVariableTriggerEventCountSchema,
          ),
        ).or(OrchestrationCacheVariableExternalDataSchema),
      }),
    )
    .output(
      type({
        'cache_variable?': type(
          type(OrchestrationCacheVariableRecentValueSchema).or(
            OrchestrationCacheVariableTriggerEventCountSchema,
          ),
        ).or(OrchestrationCacheVariableExternalDataSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableId: t.procedure
    .input(type({ service_id: 'string', cache_variable_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableIdData: t.procedure
    .input(type({ service_id: 'string', cache_variable_id: 'string' }))
    .output(
      type(
        type(
          type({
            cache_variable_data: type('string').describe(
              'The string value to set on an external data cache variable configured with `data_type: string`.',
            ),
            'updated_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date/time the cache variable data was last updated.'),
          }),
        ).or(
          type({
            cache_variable_data: type('number').describe(
              'The number value to set on an external data cache variable configured with `data_type: number`.',
            ),
            'updated_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date/time the cache variable data was last updated.'),
          }),
        ),
      ).or(
        type({
          cache_variable_data: type('boolean').describe(
            'The boolean value to set on an external data cache variable configured with `data_type: boolean`.',
          ),
          'updated_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The date/time the cache variable data was last updated.'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableIdData: t.procedure
    .input(
      type({
        service_id: 'string',
        cache_variable_id: 'string',
        body: type(
          type(
            OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf0Response,
          ).or(
            OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf1Response,
          ),
        ).or(OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf2Response),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableIdData: t.procedure
    .input(type({ service_id: 'string', cache_variable_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsIdEnablements: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        'enablements?': type(FeatureEnablementSchema)
          .array()
          .describe('Array of feature enablement settings.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsIdEnablementsFeatureName: t.procedure
    .input(type({ id: 'string', feature_name: "'aiops'", enablement: FeatureEnablementSchema }))
    .output(type({ 'enablement?': FeatureEnablementSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
