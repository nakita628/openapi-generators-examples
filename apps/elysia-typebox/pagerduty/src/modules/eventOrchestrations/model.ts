import { t, type UnwrapSchema } from 'elysia'
import {
  FeatureEnablementSchema,
  OrchestrationSchema,
  OrchestrationCacheVariableExternalDataSchema,
  OrchestrationCacheVariableRecentValueSchema,
  OrchestrationCacheVariableTriggerEventCountSchema,
  OrchestrationGlobalSchema,
  OrchestrationIntegrationSchema,
  OrchestrationRouterSchema,
  OrchestrationUnroutedSchema,
  OrchestrationWarningIneligibleSchema,
  OrchestrationWarningInvalidDataSchema,
  PaginationSchema,
  ServiceOrchestrationSchema,
} from '../../components/schemas'

export const EventOrchestrationsModel = {
  listEventOrchestrationsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort_by: t.Optional(
      t.UnionEnum(
        ['name:asc', 'name:desc', 'routes:asc', 'routes:desc', 'created_at:asc', 'created_at:desc'],
        { default: 'name:asc' },
      ),
    ),
  }),
  listEventOrchestrationsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listEventOrchestrationsResponse200: t.Intersect([
    PaginationSchema,
    t.Object({
      orchestrations: t.Optional(
        t.Array(
          t.Object({
            id: t.ReadonlyOptional(
              t.String({ description: 'ID of the Orchestration.', readOnly: true }),
            ),
            self: t.ReadonlyOptional(
              t.String({
                format: 'url',
                description: 'The API show URL at which the object is accessible',
                readOnly: true,
              }),
            ),
            name: t.Optional(t.String({ description: 'Name of the Orchestration.' })),
            description: t.Optional(
              t.String({ description: "A description of this Orchestration's purpose." }),
            ),
            team: t.Optional(
              t.Object(
                {
                  id: t.Optional(t.String()),
                  type: t.ReadonlyOptional(
                    t.String({
                      description: 'A string that determines the schema of the object',
                      readOnly: true,
                    }),
                  ),
                  self: t.ReadonlyOptional(
                    t.String({
                      format: 'url',
                      description: 'The API show URL at which the object is accessible',
                      readOnly: true,
                    }),
                  ),
                },
                {
                  description:
                    'Reference to the team that owns the Orchestration. If none is specified, only admins have access.',
                },
              ),
            ),
            routes: t.ReadonlyOptional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Number of different Service Orchestration being routed to',
                readOnly: true,
              }),
            ),
            created_at: t.ReadonlyOptional(
              t.Date({ description: 'The date the Orchestration was created at.', readOnly: true }),
            ),
            created_by: t.ReadonlyOptional(
              t.Object(
                {
                  id: t.ReadonlyOptional(t.String({ readOnly: true })),
                  type: t.ReadonlyOptional(
                    t.String({
                      description: 'A string that determines the schema of the object',
                      readOnly: true,
                    }),
                  ),
                  self: t.ReadonlyOptional(
                    t.String({
                      format: 'url',
                      description: 'The API show URL at which the object is accessible',
                      readOnly: true,
                    }),
                  ),
                },
                {
                  description: 'Reference to the user that has created the Orchestration.',
                  readOnly: true,
                },
              ),
            ),
            updated_at: t.ReadonlyOptional(
              t.Date({
                description: 'The date the Orchestration was last updated.',
                readOnly: true,
              }),
            ),
            updated_by: t.ReadonlyOptional(
              t.Object(
                {
                  id: t.ReadonlyOptional(t.String({ readOnly: true })),
                  type: t.ReadonlyOptional(
                    t.String({
                      description: 'A string that determines the schema of the object',
                      readOnly: true,
                    }),
                  ),
                  self: t.ReadonlyOptional(
                    t.String({
                      format: 'url',
                      description: 'The API show URL at which the object is accessible',
                      readOnly: true,
                    }),
                  ),
                },
                {
                  description: 'Reference to the user that has updated the Orchestration last.',
                  readOnly: true,
                },
              ),
            ),
            version: t.ReadonlyOptional(
              t.String({ description: 'Version of the Orchestration.', readOnly: true }),
            ),
          }),
        ),
      ),
    }),
  ]),
  listEventOrchestrationsResponse401: t.Unknown(),
  listEventOrchestrationsResponse403: t.Unknown(),
  listEventOrchestrationsResponse404: t.Unknown(),
  postOrchestrationHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  postOrchestrationBody: t.Object({ orchestration: OrchestrationSchema }),
  postOrchestrationResponse201: t.Object({ orchestration: t.Optional(OrchestrationSchema) }),
  postOrchestrationResponse400: t.Unknown(),
  postOrchestrationResponse401: t.Unknown(),
  postOrchestrationResponse403: t.Unknown(),
  postOrchestrationResponse404: t.Unknown(),
  postOrchestrationResponse405: t.Unknown(),
  postOrchestrationResponse409: t.Object(
    {
      error: t.Optional(
        t.Object(
          {
            code: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
            message: t.ReadonlyOptional(
              t.String({ description: 'Error message string', readOnly: true }),
            ),
            errors: t.ReadonlyOptional(
              t.Array(t.String({ description: 'Human-readable error details', readOnly: true }), {
                readOnly: true,
              }),
            ),
          },
          { example: { message: 'Not Found', code: 2100 } },
        ),
      ),
    },
    { description: 'Generic error response from the PagerDuty API' },
  ),
  getOrchestrationParams: t.Object({ id: t.String() }),
  getOrchestrationHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getOrchestrationResponse200: t.Object({ orchestration: t.Optional(OrchestrationSchema) }),
  getOrchestrationResponse400: t.Unknown(),
  getOrchestrationResponse401: t.Unknown(),
  getOrchestrationResponse403: t.Unknown(),
  getOrchestrationResponse404: t.Unknown(),
  updateOrchestrationParams: t.Object({ id: t.String() }),
  updateOrchestrationHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateOrchestrationBody: t.Object({ orchestration: OrchestrationSchema }),
  updateOrchestrationResponse200: t.Object({ orchestration: t.Optional(OrchestrationSchema) }),
  updateOrchestrationResponse400: t.Unknown(),
  updateOrchestrationResponse401: t.Unknown(),
  updateOrchestrationResponse403: t.Unknown(),
  updateOrchestrationResponse404: t.Unknown(),
  updateOrchestrationResponse405: t.Unknown(),
  updateOrchestrationResponse409: t.Object(
    {
      error: t.Optional(
        t.Object(
          {
            code: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
            message: t.ReadonlyOptional(
              t.String({ description: 'Error message string', readOnly: true }),
            ),
            errors: t.ReadonlyOptional(
              t.Array(t.String({ description: 'Human-readable error details', readOnly: true }), {
                readOnly: true,
              }),
            ),
          },
          { example: { message: 'Not Found', code: 2100 } },
        ),
      ),
    },
    { description: 'Generic error response from the PagerDuty API' },
  ),
  deleteOrchestrationParams: t.Object({ id: t.String() }),
  deleteOrchestrationHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  deleteOrchestrationResponse400: t.Unknown(),
  deleteOrchestrationResponse401: t.Unknown(),
  deleteOrchestrationResponse403: t.Unknown(),
  deleteOrchestrationResponse404: t.Unknown(),
  deleteOrchestrationResponse405: t.Unknown(),
  deleteOrchestrationResponse409: t.Object(
    {
      error: t.Optional(
        t.Object(
          {
            code: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
            message: t.ReadonlyOptional(
              t.String({ description: 'Error message string', readOnly: true }),
            ),
            errors: t.ReadonlyOptional(
              t.Array(t.String({ description: 'Human-readable error details', readOnly: true }), {
                readOnly: true,
              }),
            ),
          },
          { example: { message: 'Not Found', code: 2100 } },
        ),
      ),
    },
    { description: 'Generic error response from the PagerDuty API' },
  ),
  listOrchestrationIntegrationsParams: t.Object({ id: t.String() }),
  listOrchestrationIntegrationsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listOrchestrationIntegrationsResponse200: t.Object({
    integrations: t.Optional(t.Array(OrchestrationIntegrationSchema)),
    total: t.Optional(t.Unknown()),
  }),
  listOrchestrationIntegrationsResponse400: t.Unknown(),
  listOrchestrationIntegrationsResponse401: t.Unknown(),
  listOrchestrationIntegrationsResponse403: t.Unknown(),
  listOrchestrationIntegrationsResponse405: t.Unknown(),
  postOrchestrationIntegrationParams: t.Object({ id: t.String() }),
  postOrchestrationIntegrationHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  postOrchestrationIntegrationBody: t.Object({
    integration: t.Object({ label: t.String({ description: 'Name of the Integration.' }) }),
  }),
  postOrchestrationIntegrationResponse201: t.Object({
    integration: t.Optional(OrchestrationIntegrationSchema),
  }),
  postOrchestrationIntegrationResponse400: t.Unknown(),
  postOrchestrationIntegrationResponse401: t.Unknown(),
  postOrchestrationIntegrationResponse403: t.Unknown(),
  postOrchestrationIntegrationResponse404: t.Unknown(),
  postOrchestrationIntegrationResponse405: t.Unknown(),
  postOrchestrationIntegrationResponse409: t.Object(
    {
      error: t.Optional(
        t.Object(
          {
            code: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
            message: t.ReadonlyOptional(
              t.String({ description: 'Error message string', readOnly: true }),
            ),
            errors: t.ReadonlyOptional(
              t.Array(t.String({ description: 'Human-readable error details', readOnly: true }), {
                readOnly: true,
              }),
            ),
          },
          { example: { message: 'Not Found', code: 2100 } },
        ),
      ),
    },
    { description: 'Generic error response from the PagerDuty API' },
  ),
  getOrchestrationIntegrationParams: t.Object({ id: t.String(), integration_id: t.String() }),
  getOrchestrationIntegrationHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getOrchestrationIntegrationResponse200: t.Object({
    integration: t.Optional(OrchestrationIntegrationSchema),
  }),
  getOrchestrationIntegrationResponse400: t.Unknown(),
  getOrchestrationIntegrationResponse401: t.Unknown(),
  getOrchestrationIntegrationResponse403: t.Unknown(),
  getOrchestrationIntegrationResponse405: t.Unknown(),
  updateOrchestrationIntegrationParams: t.Object({ id: t.String(), integration_id: t.String() }),
  updateOrchestrationIntegrationHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateOrchestrationIntegrationBody: t.Object({
    integration: t.Object({ label: t.String({ description: 'Name of the Integration.' }) }),
  }),
  updateOrchestrationIntegrationResponse200: t.Object({
    integration: t.Optional(OrchestrationIntegrationSchema),
  }),
  updateOrchestrationIntegrationResponse400: t.Unknown(),
  updateOrchestrationIntegrationResponse401: t.Unknown(),
  updateOrchestrationIntegrationResponse403: t.Unknown(),
  updateOrchestrationIntegrationResponse404: t.Unknown(),
  updateOrchestrationIntegrationResponse405: t.Unknown(),
  updateOrchestrationIntegrationResponse409: t.Object(
    {
      error: t.Optional(
        t.Object(
          {
            code: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
            message: t.ReadonlyOptional(
              t.String({ description: 'Error message string', readOnly: true }),
            ),
            errors: t.ReadonlyOptional(
              t.Array(t.String({ description: 'Human-readable error details', readOnly: true }), {
                readOnly: true,
              }),
            ),
          },
          { example: { message: 'Not Found', code: 2100 } },
        ),
      ),
    },
    { description: 'Generic error response from the PagerDuty API' },
  ),
  deleteOrchestrationIntegrationParams: t.Object({ id: t.String(), integration_id: t.String() }),
  deleteOrchestrationIntegrationHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  deleteOrchestrationIntegrationResponse401: t.Unknown(),
  deleteOrchestrationIntegrationResponse403: t.Unknown(),
  deleteOrchestrationIntegrationResponse404: t.Unknown(),
  deleteOrchestrationIntegrationResponse405: t.Unknown(),
  deleteOrchestrationIntegrationResponse409: t.Object(
    {
      error: t.Optional(
        t.Object(
          {
            code: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
            message: t.ReadonlyOptional(
              t.String({ description: 'Error message string', readOnly: true }),
            ),
            errors: t.ReadonlyOptional(
              t.Array(t.String({ description: 'Human-readable error details', readOnly: true }), {
                readOnly: true,
              }),
            ),
          },
          { example: { message: 'Not Found', code: 2100 } },
        ),
      ),
    },
    { description: 'Generic error response from the PagerDuty API' },
  ),
  migrateOrchestrationIntegrationParams: t.Object({ id: t.String() }),
  migrateOrchestrationIntegrationHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  migrateOrchestrationIntegrationBody: t.Object({
    source_id: t.String({
      description: "The ID of the Event Orchestration you'll be moving the Integration away from",
    }),
    source_type: t.Literal('orchestration', {
      description: 'The type of of the `source_id` object',
    }),
    integration_id: t.String({ description: "The ID of the Integration you'll be moving" }),
  }),
  migrateOrchestrationIntegrationResponse200: t.Object({
    integrations: t.Optional(t.Array(OrchestrationIntegrationSchema)),
    total: t.Optional(t.Unknown()),
  }),
  migrateOrchestrationIntegrationResponse400: t.Unknown(),
  migrateOrchestrationIntegrationResponse401: t.Unknown(),
  migrateOrchestrationIntegrationResponse403: t.Unknown(),
  migrateOrchestrationIntegrationResponse404: t.Unknown(),
  migrateOrchestrationIntegrationResponse405: t.Unknown(),
  migrateOrchestrationIntegrationResponse409: t.Object(
    {
      error: t.Optional(
        t.Object(
          {
            code: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
            message: t.ReadonlyOptional(
              t.String({ description: 'Error message string', readOnly: true }),
            ),
            errors: t.ReadonlyOptional(
              t.Array(t.String({ description: 'Human-readable error details', readOnly: true }), {
                readOnly: true,
              }),
            ),
          },
          { example: { message: 'Not Found', code: 2100 } },
        ),
      ),
    },
    { description: 'Generic error response from the PagerDuty API' },
  ),
  getOrchPathGlobalParams: t.Object({ id: t.String() }),
  getOrchPathGlobalHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getOrchPathGlobalResponse400: t.Unknown(),
  getOrchPathGlobalResponse401: t.Unknown(),
  getOrchPathGlobalResponse403: t.Unknown(),
  getOrchPathGlobalResponse404: t.Unknown(),
  updateOrchPathGlobalParams: t.Object({ id: t.String() }),
  updateOrchPathGlobalHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateOrchPathGlobalResponse200: t.Intersect([
    OrchestrationGlobalSchema,
    t.Object({
      warnings: t.Optional(
        t.Array(
          t.Union([OrchestrationWarningIneligibleSchema, OrchestrationWarningInvalidDataSchema]),
        ),
      ),
    }),
  ]),
  updateOrchPathGlobalResponse400: t.Unknown(),
  updateOrchPathGlobalResponse401: t.Unknown(),
  updateOrchPathGlobalResponse403: t.Unknown(),
  updateOrchPathGlobalResponse404: t.Unknown(),
  updateOrchPathGlobalResponse405: t.Unknown(),
  updateOrchPathGlobalResponse409: t.Object(
    {
      error: t.Optional(
        t.Object(
          {
            code: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
            message: t.ReadonlyOptional(
              t.String({ description: 'Error message string', readOnly: true }),
            ),
            errors: t.ReadonlyOptional(
              t.Array(t.String({ description: 'Human-readable error details', readOnly: true }), {
                readOnly: true,
              }),
            ),
          },
          { example: { message: 'Not Found', code: 2100 } },
        ),
      ),
    },
    { description: 'Generic error response from the PagerDuty API' },
  ),
  getOrchPathRouterParams: t.Object({ id: t.String() }),
  getOrchPathRouterHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getOrchPathRouterResponse400: t.Unknown(),
  getOrchPathRouterResponse401: t.Unknown(),
  getOrchPathRouterResponse403: t.Unknown(),
  getOrchPathRouterResponse404: t.Unknown(),
  updateOrchPathRouterParams: t.Object({ id: t.String() }),
  updateOrchPathRouterHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateOrchPathRouterResponse200: t.Intersect([
    OrchestrationRouterSchema,
    t.Object({
      warnings: t.Optional(
        t.Array(OrchestrationWarningIneligibleSchema, {
          description:
            'List of applicable warnings messages for each rule using a feature not available on your account plan.',
        }),
      ),
    }),
  ]),
  updateOrchPathRouterResponse400: t.Unknown(),
  updateOrchPathRouterResponse401: t.Unknown(),
  updateOrchPathRouterResponse403: t.Unknown(),
  updateOrchPathRouterResponse404: t.Unknown(),
  updateOrchPathRouterResponse405: t.Unknown(),
  updateOrchPathRouterResponse409: t.Object(
    {
      error: t.Optional(
        t.Object(
          {
            code: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
            message: t.ReadonlyOptional(
              t.String({ description: 'Error message string', readOnly: true }),
            ),
            errors: t.ReadonlyOptional(
              t.Array(t.String({ description: 'Human-readable error details', readOnly: true }), {
                readOnly: true,
              }),
            ),
          },
          { example: { message: 'Not Found', code: 2100 } },
        ),
      ),
    },
    { description: 'Generic error response from the PagerDuty API' },
  ),
  getOrchPathUnroutedParams: t.Object({ id: t.String() }),
  getOrchPathUnroutedHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getOrchPathUnroutedResponse400: t.Unknown(),
  getOrchPathUnroutedResponse401: t.Unknown(),
  getOrchPathUnroutedResponse403: t.Unknown(),
  getOrchPathUnroutedResponse404: t.Unknown(),
  updateOrchPathUnroutedParams: t.Object({ id: t.String() }),
  updateOrchPathUnroutedHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateOrchPathUnroutedResponse200: t.Intersect([
    OrchestrationUnroutedSchema,
    t.Object({
      warnings: t.Optional(
        t.Array(OrchestrationWarningIneligibleSchema, {
          description:
            'List of applicable warnings messages for each rule using a feature not available on your account plan.',
        }),
      ),
    }),
  ]),
  updateOrchPathUnroutedResponse400: t.Unknown(),
  updateOrchPathUnroutedResponse401: t.Unknown(),
  updateOrchPathUnroutedResponse403: t.Unknown(),
  updateOrchPathUnroutedResponse404: t.Unknown(),
  updateOrchPathUnroutedResponse405: t.Unknown(),
  updateOrchPathUnroutedResponse409: t.Object(
    {
      error: t.Optional(
        t.Object(
          {
            code: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
            message: t.ReadonlyOptional(
              t.String({ description: 'Error message string', readOnly: true }),
            ),
            errors: t.ReadonlyOptional(
              t.Array(t.String({ description: 'Human-readable error details', readOnly: true }), {
                readOnly: true,
              }),
            ),
          },
          { example: { message: 'Not Found', code: 2100 } },
        ),
      ),
    },
    { description: 'Generic error response from the PagerDuty API' },
  ),
  getOrchPathServiceParams: t.Object({ service_id: t.String() }),
  getOrchPathServiceQuery: t.Object({ 'include[]': t.Optional(t.Literal('migrated_metadata')) }),
  getOrchPathServiceHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getOrchPathServiceResponse400: t.Unknown(),
  getOrchPathServiceResponse401: t.Unknown(),
  getOrchPathServiceResponse403: t.Unknown(),
  getOrchPathServiceResponse404: t.Unknown(),
  updateOrchPathServiceParams: t.Object({ service_id: t.String() }),
  updateOrchPathServiceHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateOrchPathServiceResponse200: t.Intersect([
    ServiceOrchestrationSchema,
    t.Object({
      warnings: t.Optional(
        t.Array(
          t.Union([OrchestrationWarningIneligibleSchema, OrchestrationWarningInvalidDataSchema]),
        ),
      ),
    }),
  ]),
  updateOrchPathServiceResponse400: t.Unknown(),
  updateOrchPathServiceResponse401: t.Unknown(),
  updateOrchPathServiceResponse403: t.Unknown(),
  updateOrchPathServiceResponse404: t.Unknown(),
  updateOrchPathServiceResponse405: t.Unknown(),
  updateOrchPathServiceResponse409: t.Object(
    {
      error: t.Optional(
        t.Object(
          {
            code: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
            message: t.ReadonlyOptional(
              t.String({ description: 'Error message string', readOnly: true }),
            ),
            errors: t.ReadonlyOptional(
              t.Array(t.String({ description: 'Human-readable error details', readOnly: true }), {
                readOnly: true,
              }),
            ),
          },
          { example: { message: 'Not Found', code: 2100 } },
        ),
      ),
    },
    { description: 'Generic error response from the PagerDuty API' },
  ),
  getOrchActiveStatusParams: t.Object({ service_id: t.String() }),
  getOrchActiveStatusHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getOrchActiveStatusResponse200: t.Object({
    active: t.Optional(t.Boolean({ description: 'The status of the service orchestration.' })),
  }),
  getOrchActiveStatusResponse400: t.Unknown(),
  getOrchActiveStatusResponse401: t.Unknown(),
  getOrchActiveStatusResponse403: t.Unknown(),
  getOrchActiveStatusResponse404: t.Unknown(),
  updateOrchActiveStatusParams: t.Object({ service_id: t.String() }),
  updateOrchActiveStatusHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateOrchActiveStatusBody: t.Unknown(),
  updateOrchActiveStatusResponse200: t.Object({
    active: t.Optional(t.Boolean({ description: 'The status of the service orchestration.' })),
  }),
  updateOrchActiveStatusResponse400: t.Unknown(),
  updateOrchActiveStatusResponse401: t.Unknown(),
  updateOrchActiveStatusResponse403: t.Unknown(),
  updateOrchActiveStatusResponse404: t.Unknown(),
  updateOrchActiveStatusResponse405: t.Unknown(),
  updateOrchActiveStatusResponse409: t.Object(
    {
      error: t.Optional(
        t.Object(
          {
            code: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
            message: t.ReadonlyOptional(
              t.String({ description: 'Error message string', readOnly: true }),
            ),
            errors: t.ReadonlyOptional(
              t.Array(t.String({ description: 'Human-readable error details', readOnly: true }), {
                readOnly: true,
              }),
            ),
          },
          { example: { message: 'Not Found', code: 2100 } },
        ),
      ),
    },
    { description: 'Generic error response from the PagerDuty API' },
  ),
  listCacheVarOnGlobalOrchParams: t.Object({ id: t.String() }),
  listCacheVarOnGlobalOrchHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listCacheVarOnGlobalOrchResponse200: t.Object({
    cache_variables: t.Optional(
      t.Array(
        t.Union([
          OrchestrationCacheVariableRecentValueSchema,
          OrchestrationCacheVariableTriggerEventCountSchema,
          OrchestrationCacheVariableExternalDataSchema,
        ]),
      ),
    ),
  }),
  listCacheVarOnGlobalOrchResponse400: t.Unknown(),
  listCacheVarOnGlobalOrchResponse401: t.Unknown(),
  listCacheVarOnGlobalOrchResponse403: t.Unknown(),
  listCacheVarOnGlobalOrchResponse404: t.Unknown(),
  createCacheVarOnGlobalOrchParams: t.Object({ id: t.String() }),
  createCacheVarOnGlobalOrchHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  createCacheVarOnGlobalOrchBody: t.Object({
    cache_variable: t.Union([
      OrchestrationCacheVariableRecentValueSchema,
      OrchestrationCacheVariableTriggerEventCountSchema,
      OrchestrationCacheVariableExternalDataSchema,
    ]),
  }),
  createCacheVarOnGlobalOrchResponse200: t.Object({
    cache_variable: t.Optional(
      t.Union([
        OrchestrationCacheVariableRecentValueSchema,
        OrchestrationCacheVariableTriggerEventCountSchema,
        OrchestrationCacheVariableExternalDataSchema,
      ]),
    ),
  }),
  createCacheVarOnGlobalOrchResponse400: t.Unknown(),
  createCacheVarOnGlobalOrchResponse401: t.Unknown(),
  createCacheVarOnGlobalOrchResponse403: t.Unknown(),
  createCacheVarOnGlobalOrchResponse404: t.Unknown(),
  createCacheVarOnGlobalOrchResponse405: t.Unknown(),
  getCacheVarOnGlobalOrchParams: t.Object({ id: t.String(), cache_variable_id: t.String() }),
  getCacheVarOnGlobalOrchHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getCacheVarOnGlobalOrchResponse200: t.Object({
    cache_variable: t.Optional(
      t.Union([
        OrchestrationCacheVariableRecentValueSchema,
        OrchestrationCacheVariableTriggerEventCountSchema,
        OrchestrationCacheVariableExternalDataSchema,
      ]),
    ),
  }),
  getCacheVarOnGlobalOrchResponse400: t.Unknown(),
  getCacheVarOnGlobalOrchResponse401: t.Unknown(),
  getCacheVarOnGlobalOrchResponse403: t.Unknown(),
  getCacheVarOnGlobalOrchResponse404: t.Unknown(),
  updateCacheVarOnGlobalOrchParams: t.Object({ id: t.String(), cache_variable_id: t.String() }),
  updateCacheVarOnGlobalOrchHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateCacheVarOnGlobalOrchBody: t.Object({
    cache_variable: t.Union([
      OrchestrationCacheVariableRecentValueSchema,
      OrchestrationCacheVariableTriggerEventCountSchema,
      OrchestrationCacheVariableExternalDataSchema,
    ]),
  }),
  updateCacheVarOnGlobalOrchResponse200: t.Object({
    cache_variable: t.Optional(
      t.Union([
        OrchestrationCacheVariableRecentValueSchema,
        OrchestrationCacheVariableTriggerEventCountSchema,
        OrchestrationCacheVariableExternalDataSchema,
      ]),
    ),
  }),
  updateCacheVarOnGlobalOrchResponse400: t.Unknown(),
  updateCacheVarOnGlobalOrchResponse401: t.Unknown(),
  updateCacheVarOnGlobalOrchResponse403: t.Unknown(),
  updateCacheVarOnGlobalOrchResponse404: t.Unknown(),
  updateCacheVarOnGlobalOrchResponse405: t.Unknown(),
  deleteCacheVarOnGlobalOrchParams: t.Object({ id: t.String(), cache_variable_id: t.String() }),
  deleteCacheVarOnGlobalOrchHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  deleteCacheVarOnGlobalOrchResponse400: t.Unknown(),
  deleteCacheVarOnGlobalOrchResponse401: t.Unknown(),
  deleteCacheVarOnGlobalOrchResponse403: t.Unknown(),
  deleteCacheVarOnGlobalOrchResponse404: t.Unknown(),
  getExternalDataCacheVarDataOnGlobalOrchParams: t.Object({
    id: t.String(),
    cache_variable_id: t.String(),
  }),
  getExternalDataCacheVarDataOnGlobalOrchHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getExternalDataCacheVarDataOnGlobalOrchResponse200: t.Union([
    t.Object(
      {
        cache_variable_data: t.String({
          example: 'Hello World!',
          description:
            'The string value to set on an external data cache variable configured with `data_type: string`.',
        }),
        updated_at: t.ReadonlyOptional(
          t.Date({
            description: 'The date/time the cache variable data was last updated.',
            readOnly: true,
          }),
        ),
      },
      { title: 'String Data' },
    ),
    t.Object(
      {
        cache_variable_data: t.Number({
          example: 45.678,
          description:
            'The number value to set on an external data cache variable configured with `data_type: number`.',
        }),
        updated_at: t.ReadonlyOptional(
          t.Date({
            description: 'The date/time the cache variable data was last updated.',
            readOnly: true,
          }),
        ),
      },
      { title: 'Number Data' },
    ),
    t.Object(
      {
        cache_variable_data: t.Boolean({
          example: true,
          description:
            'The boolean value to set on an external data cache variable configured with `data_type: boolean`.',
        }),
        updated_at: t.ReadonlyOptional(
          t.Date({
            description: 'The date/time the cache variable data was last updated.',
            readOnly: true,
          }),
        ),
      },
      { title: 'Boolean Data' },
    ),
  ]),
  getExternalDataCacheVarDataOnGlobalOrchResponse400: t.Unknown(),
  getExternalDataCacheVarDataOnGlobalOrchResponse401: t.Unknown(),
  getExternalDataCacheVarDataOnGlobalOrchResponse403: t.Unknown(),
  getExternalDataCacheVarDataOnGlobalOrchResponse404: t.Unknown(),
  updateExternalDataCacheVarDataOnGlobalOrchParams: t.Object({
    id: t.String(),
    cache_variable_id: t.String(),
  }),
  updateExternalDataCacheVarDataOnGlobalOrchHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateExternalDataCacheVarDataOnGlobalOrchBody: t.Union([t.Unknown(), t.Unknown(), t.Unknown()]),
  updateExternalDataCacheVarDataOnGlobalOrchResponse400: t.Unknown(),
  updateExternalDataCacheVarDataOnGlobalOrchResponse401: t.Unknown(),
  updateExternalDataCacheVarDataOnGlobalOrchResponse403: t.Unknown(),
  updateExternalDataCacheVarDataOnGlobalOrchResponse404: t.Unknown(),
  updateExternalDataCacheVarDataOnGlobalOrchResponse405: t.Unknown(),
  deleteExternalDataCacheVarDataOnGlobalOrchParams: t.Object({
    id: t.String(),
    cache_variable_id: t.String(),
  }),
  deleteExternalDataCacheVarDataOnGlobalOrchHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  deleteExternalDataCacheVarDataOnGlobalOrchResponse400: t.Unknown(),
  deleteExternalDataCacheVarDataOnGlobalOrchResponse401: t.Unknown(),
  deleteExternalDataCacheVarDataOnGlobalOrchResponse403: t.Unknown(),
  deleteExternalDataCacheVarDataOnGlobalOrchResponse404: t.Unknown(),
  listCacheVarOnServiceOrchParams: t.Object({ service_id: t.String() }),
  listCacheVarOnServiceOrchHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listCacheVarOnServiceOrchResponse200: t.Object({
    cache_variables: t.Optional(
      t.Array(
        t.Union([
          OrchestrationCacheVariableRecentValueSchema,
          OrchestrationCacheVariableTriggerEventCountSchema,
          OrchestrationCacheVariableExternalDataSchema,
        ]),
      ),
    ),
  }),
  listCacheVarOnServiceOrchResponse400: t.Unknown(),
  listCacheVarOnServiceOrchResponse401: t.Unknown(),
  listCacheVarOnServiceOrchResponse403: t.Unknown(),
  listCacheVarOnServiceOrchResponse404: t.Unknown(),
  createCacheVarOnServiceOrchParams: t.Object({ service_id: t.String() }),
  createCacheVarOnServiceOrchHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  createCacheVarOnServiceOrchBody: t.Object({
    cache_variable: t.Union([
      OrchestrationCacheVariableRecentValueSchema,
      OrchestrationCacheVariableTriggerEventCountSchema,
      OrchestrationCacheVariableExternalDataSchema,
    ]),
  }),
  createCacheVarOnServiceOrchResponse200: t.Object({
    cache_variable: t.Optional(
      t.Union([
        OrchestrationCacheVariableRecentValueSchema,
        OrchestrationCacheVariableTriggerEventCountSchema,
        OrchestrationCacheVariableExternalDataSchema,
      ]),
    ),
  }),
  createCacheVarOnServiceOrchResponse400: t.Unknown(),
  createCacheVarOnServiceOrchResponse401: t.Unknown(),
  createCacheVarOnServiceOrchResponse403: t.Unknown(),
  createCacheVarOnServiceOrchResponse404: t.Unknown(),
  createCacheVarOnServiceOrchResponse405: t.Unknown(),
  getCacheVarOnServiceOrchParams: t.Object({
    service_id: t.String(),
    cache_variable_id: t.String(),
  }),
  getCacheVarOnServiceOrchHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getCacheVarOnServiceOrchResponse200: t.Object({
    cache_variable: t.Optional(
      t.Union([
        OrchestrationCacheVariableRecentValueSchema,
        OrchestrationCacheVariableTriggerEventCountSchema,
        OrchestrationCacheVariableExternalDataSchema,
      ]),
    ),
  }),
  getCacheVarOnServiceOrchResponse400: t.Unknown(),
  getCacheVarOnServiceOrchResponse401: t.Unknown(),
  getCacheVarOnServiceOrchResponse403: t.Unknown(),
  getCacheVarOnServiceOrchResponse404: t.Unknown(),
  updateCacheVarOnServiceOrchParams: t.Object({
    service_id: t.String(),
    cache_variable_id: t.String(),
  }),
  updateCacheVarOnServiceOrchHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateCacheVarOnServiceOrchBody: t.Object({
    cache_variable: t.Union([
      OrchestrationCacheVariableRecentValueSchema,
      OrchestrationCacheVariableTriggerEventCountSchema,
      OrchestrationCacheVariableExternalDataSchema,
    ]),
  }),
  updateCacheVarOnServiceOrchResponse200: t.Object({
    cache_variable: t.Optional(
      t.Union([
        OrchestrationCacheVariableRecentValueSchema,
        OrchestrationCacheVariableTriggerEventCountSchema,
        OrchestrationCacheVariableExternalDataSchema,
      ]),
    ),
  }),
  updateCacheVarOnServiceOrchResponse400: t.Unknown(),
  updateCacheVarOnServiceOrchResponse401: t.Unknown(),
  updateCacheVarOnServiceOrchResponse403: t.Unknown(),
  updateCacheVarOnServiceOrchResponse404: t.Unknown(),
  updateCacheVarOnServiceOrchResponse405: t.Unknown(),
  deleteCacheVarOnServiceOrchParams: t.Object({
    service_id: t.String(),
    cache_variable_id: t.String(),
  }),
  deleteCacheVarOnServiceOrchHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  deleteCacheVarOnServiceOrchResponse400: t.Unknown(),
  deleteCacheVarOnServiceOrchResponse401: t.Unknown(),
  deleteCacheVarOnServiceOrchResponse403: t.Unknown(),
  deleteCacheVarOnServiceOrchResponse404: t.Unknown(),
  getExternalDataCacheVarDataOnServiceOrchParams: t.Object({
    service_id: t.String(),
    cache_variable_id: t.String(),
  }),
  getExternalDataCacheVarDataOnServiceOrchHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getExternalDataCacheVarDataOnServiceOrchResponse200: t.Union([
    t.Object(
      {
        cache_variable_data: t.String({
          example: 'Hello World!',
          description:
            'The string value to set on an external data cache variable configured with `data_type: string`.',
        }),
        updated_at: t.ReadonlyOptional(
          t.Date({
            description: 'The date/time the cache variable data was last updated.',
            readOnly: true,
          }),
        ),
      },
      { title: 'String Data' },
    ),
    t.Object(
      {
        cache_variable_data: t.Number({
          example: 45.678,
          description:
            'The number value to set on an external data cache variable configured with `data_type: number`.',
        }),
        updated_at: t.ReadonlyOptional(
          t.Date({
            description: 'The date/time the cache variable data was last updated.',
            readOnly: true,
          }),
        ),
      },
      { title: 'Number Data' },
    ),
    t.Object(
      {
        cache_variable_data: t.Boolean({
          example: true,
          description:
            'The boolean value to set on an external data cache variable configured with `data_type: boolean`.',
        }),
        updated_at: t.ReadonlyOptional(
          t.Date({
            description: 'The date/time the cache variable data was last updated.',
            readOnly: true,
          }),
        ),
      },
      { title: 'Boolean Data' },
    ),
  ]),
  getExternalDataCacheVarDataOnServiceOrchResponse400: t.Unknown(),
  getExternalDataCacheVarDataOnServiceOrchResponse401: t.Unknown(),
  getExternalDataCacheVarDataOnServiceOrchResponse403: t.Unknown(),
  getExternalDataCacheVarDataOnServiceOrchResponse404: t.Unknown(),
  updateExternalDataCacheVarDataOnServiceOrchParams: t.Object({
    service_id: t.String(),
    cache_variable_id: t.String(),
  }),
  updateExternalDataCacheVarDataOnServiceOrchHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateExternalDataCacheVarDataOnServiceOrchBody: t.Union([t.Unknown(), t.Unknown(), t.Unknown()]),
  updateExternalDataCacheVarDataOnServiceOrchResponse400: t.Unknown(),
  updateExternalDataCacheVarDataOnServiceOrchResponse401: t.Unknown(),
  updateExternalDataCacheVarDataOnServiceOrchResponse403: t.Unknown(),
  updateExternalDataCacheVarDataOnServiceOrchResponse404: t.Unknown(),
  updateExternalDataCacheVarDataOnServiceOrchResponse405: t.Unknown(),
  deleteExternalDataCacheVarDataOnServiceOrchParams: t.Object({
    service_id: t.String(),
    cache_variable_id: t.String(),
  }),
  deleteExternalDataCacheVarDataOnServiceOrchHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  deleteExternalDataCacheVarDataOnServiceOrchResponse400: t.Unknown(),
  deleteExternalDataCacheVarDataOnServiceOrchResponse401: t.Unknown(),
  deleteExternalDataCacheVarDataOnServiceOrchResponse403: t.Unknown(),
  deleteExternalDataCacheVarDataOnServiceOrchResponse404: t.Unknown(),
  listEventOrchestrationFeatureEnablementsParams: t.Object({ id: t.String() }),
  listEventOrchestrationFeatureEnablementsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listEventOrchestrationFeatureEnablementsResponse200: t.Object({
    enablements: t.Optional(
      t.Array(FeatureEnablementSchema, { description: 'Array of feature enablement settings.' }),
    ),
  }),
  listEventOrchestrationFeatureEnablementsResponse403: t.Unknown(),
  listEventOrchestrationFeatureEnablementsResponse404: t.Unknown(),
  listEventOrchestrationFeatureEnablementsResponse500: t.Unknown(),
  updateEventOrchestrationFeatureEnablementsParams: t.Object({
    id: t.String(),
    feature_name: t.Literal('aiops'),
  }),
  updateEventOrchestrationFeatureEnablementsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateEventOrchestrationFeatureEnablementsBody: t.Object({ enablement: FeatureEnablementSchema }),
  updateEventOrchestrationFeatureEnablementsResponse200: t.Object({
    enablement: t.Optional(FeatureEnablementSchema),
  }),
  updateEventOrchestrationFeatureEnablementsResponse400: t.Unknown(),
  updateEventOrchestrationFeatureEnablementsResponse403: t.Unknown(),
  updateEventOrchestrationFeatureEnablementsResponse404: t.Unknown(),
  updateEventOrchestrationFeatureEnablementsResponse500: t.Unknown(),
} as const

export type EventOrchestrationsModel = {
  [k in keyof typeof EventOrchestrationsModel]: UnwrapSchema<(typeof EventOrchestrationsModel)[k]>
}
