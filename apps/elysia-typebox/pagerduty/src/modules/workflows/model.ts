import { t, type UnwrapSchema } from 'elysia'
import {
  CursorPaginationSchema,
  WorkflowIntegrationSchema,
  WorkflowIntegrationConnectionSchema,
} from '../../components/schemas'

export const WorkflowsModel = {
  listWorkflowIntegrationsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cursor: t.Optional(t.String()),
    include_deprecated: t.Optional(t.Boolean({ default: false })),
  }),
  listWorkflowIntegrationsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  listWorkflowIntegrationsResponse200: t.Intersect([
    CursorPaginationSchema,
    t.Object({
      integrations: t.Array(WorkflowIntegrationSchema),
      limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      next_cursor: t.Optional(t.Union([t.String(), t.Null()])),
    }),
  ]),
  listWorkflowIntegrationsResponse400: t.Unknown(),
  listWorkflowIntegrationsResponse401: t.Unknown(),
  listWorkflowIntegrationsResponse403: t.Unknown(),
  listWorkflowIntegrationsResponse404: t.Unknown(),
  listWorkflowIntegrationsResponse429: t.Unknown(),
  getWorkflowIntegrationParams: t.Object({ integration_id: t.String() }),
  getWorkflowIntegrationHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  getWorkflowIntegrationResponse400: t.Unknown(),
  getWorkflowIntegrationResponse401: t.Unknown(),
  getWorkflowIntegrationResponse403: t.Unknown(),
  getWorkflowIntegrationResponse404: t.Unknown(),
  getWorkflowIntegrationResponse429: t.Unknown(),
  listWorkflowIntegrationConnectionsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cursor: t.Optional(t.String()),
    name: t.Optional(t.String({ example: 'PagerDuty' })),
  }),
  listWorkflowIntegrationConnectionsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  listWorkflowIntegrationConnectionsResponse200: t.Intersect([
    CursorPaginationSchema,
    t.Object({
      connections: t.Array(WorkflowIntegrationConnectionSchema),
      limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      next_cursor: t.Optional(t.Union([t.String(), t.Null()])),
    }),
  ]),
  listWorkflowIntegrationConnectionsResponse400: t.Unknown(),
  listWorkflowIntegrationConnectionsResponse401: t.Unknown(),
  listWorkflowIntegrationConnectionsResponse403: t.Unknown(),
  listWorkflowIntegrationConnectionsResponse404: t.Unknown(),
  listWorkflowIntegrationConnectionsResponse429: t.Unknown(),
  listWorkflowIntegrationConnectionsByIntegrationParams: t.Object({ integration_id: t.String() }),
  listWorkflowIntegrationConnectionsByIntegrationQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cursor: t.Optional(t.String()),
    name: t.Optional(t.String({ example: 'PagerDuty' })),
  }),
  listWorkflowIntegrationConnectionsByIntegrationHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  listWorkflowIntegrationConnectionsByIntegrationResponse200: t.Intersect([
    CursorPaginationSchema,
    t.Object({
      connections: t.Array(WorkflowIntegrationConnectionSchema),
      limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      next_cursor: t.Optional(t.Union([t.String(), t.Null()])),
    }),
  ]),
  listWorkflowIntegrationConnectionsByIntegrationResponse400: t.Unknown(),
  listWorkflowIntegrationConnectionsByIntegrationResponse401: t.Unknown(),
  listWorkflowIntegrationConnectionsByIntegrationResponse403: t.Unknown(),
  listWorkflowIntegrationConnectionsByIntegrationResponse404: t.Unknown(),
  listWorkflowIntegrationConnectionsByIntegrationResponse429: t.Unknown(),
  createWorkflowIntegrationConnectionParams: t.Object({ integration_id: t.String() }),
  createWorkflowIntegrationConnectionHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  createWorkflowIntegrationConnectionBody: t.Object(
    {
      id: t.ReadonlyOptional(t.String({ description: 'The ID of the connection', readOnly: true })),
      type: t.ReadonlyOptional(
        t.String({ description: 'The type of the connection', readOnly: true }),
      ),
      integration_id: t.ReadonlyOptional(
        t.String({
          description: 'The integration ID that this connection is associated with',
          readOnly: true,
        }),
      ),
      name: t.String({ description: 'The name given to the connection' }),
      service_url: t.Optional(
        t.String({ description: 'The URL of the service that this connection is associated with' }),
      ),
      external_id: t.Optional(
        t.String({
          description: 'The ID of the external system that this connection is used to connect to',
        }),
      ),
      external_id_label: t.Optional(
        t.String({
          description:
            'The label of the external system that this connection is used to connect to',
        }),
      ),
      scopes: t.Optional(
        t.Array(t.String({ description: 'The scopes that this connection has access to' })),
      ),
      is_default: t.Optional(
        t.Boolean({
          description:
            'Whether or not this connection is the default connection for this integration',
        }),
      ),
      health: t.ReadonlyOptional(
        t.Object(
          {
            is_healthy: t.ReadonlyOptional(
              t.Boolean({
                description: 'Whether or not the connection is healthy',
                readOnly: true,
              }),
            ),
            health_message: t.ReadonlyOptional(
              t.String({
                description: 'A message describing the health of the connection',
                readOnly: true,
              }),
            ),
            last_checked_at: t.ReadonlyOptional(
              t.Date({ description: 'The timestamp of the last health check', readOnly: true }),
            ),
          },
          { readOnly: true },
        ),
      ),
      configuration: t.Optional(
        t.Object(
          {},
          {
            description:
              "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
          },
        ),
      ),
      secrets: t.Object(
        {},
        {
          description:
            "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
        },
      ),
      teams: t.Optional(
        t.Array(
          t.Object({
            team_id: t.Optional(t.String({ description: 'The ID of the team' })),
            type: t.Optional(t.Literal('team_reference')),
          }),
          { description: 'The teams whose managers are allowed to use or edit this connection' },
        ),
      ),
      apps: t.Optional(
        t.Array(
          t.Object({
            app_id: t.Optional(t.String({ description: 'The ID of the app' })),
            type: t.Optional(t.Literal('pd_app_reference')),
          }),
          { description: 'The app IDs for this connection' },
        ),
      ),
    },
    { description: 'Create a new connection for a Workflow Integration' },
  ),
  createWorkflowIntegrationConnectionResponse400: t.Unknown(),
  createWorkflowIntegrationConnectionResponse401: t.Unknown(),
  createWorkflowIntegrationConnectionResponse403: t.Unknown(),
  createWorkflowIntegrationConnectionResponse404: t.Unknown(),
  createWorkflowIntegrationConnectionResponse429: t.Unknown(),
  getWorkflowIntegrationConnectionParams: t.Object({ integration_id: t.String(), id: t.String() }),
  getWorkflowIntegrationConnectionHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  getWorkflowIntegrationConnectionResponse400: t.Unknown(),
  getWorkflowIntegrationConnectionResponse401: t.Unknown(),
  getWorkflowIntegrationConnectionResponse403: t.Unknown(),
  getWorkflowIntegrationConnectionResponse404: t.Unknown(),
  getWorkflowIntegrationConnectionResponse429: t.Unknown(),
  deleteWorkflowIntegrationConnectionParams: t.Object({
    integration_id: t.String(),
    id: t.String(),
  }),
  deleteWorkflowIntegrationConnectionHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  deleteWorkflowIntegrationConnectionResponse400: t.Unknown(),
  deleteWorkflowIntegrationConnectionResponse401: t.Unknown(),
  deleteWorkflowIntegrationConnectionResponse403: t.Unknown(),
  deleteWorkflowIntegrationConnectionResponse404: t.Unknown(),
  deleteWorkflowIntegrationConnectionResponse429: t.Unknown(),
  updateWorkflowIntegrationConnectionParams: t.Object({
    integration_id: t.String(),
    id: t.String(),
  }),
  updateWorkflowIntegrationConnectionHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateWorkflowIntegrationConnectionBody: t.Object(
    {
      id: t.ReadonlyOptional(t.String({ description: 'The ID of the connection', readOnly: true })),
      type: t.ReadonlyOptional(
        t.String({ description: 'The type of the connection', readOnly: true }),
      ),
      integration_id: t.ReadonlyOptional(
        t.String({
          description: 'The integration ID that this connection is associated with',
          readOnly: true,
        }),
      ),
      name: t.String({ description: 'The name given to the connection' }),
      service_url: t.Optional(
        t.String({ description: 'The URL of the service that this connection is associated with' }),
      ),
      external_id: t.Optional(
        t.String({
          description: 'The ID of the external system that this connection is used to connect to',
        }),
      ),
      external_id_label: t.Optional(
        t.String({
          description:
            'The label of the external system that this connection is used to connect to',
        }),
      ),
      scopes: t.Optional(
        t.Array(t.String({ description: 'The scopes that this connection has access to' })),
      ),
      is_default: t.Optional(
        t.Boolean({
          description:
            'Whether or not this connection is the default connection for this integration',
        }),
      ),
      health: t.ReadonlyOptional(
        t.Object(
          {
            is_healthy: t.ReadonlyOptional(
              t.Boolean({
                description: 'Whether or not the connection is healthy',
                readOnly: true,
              }),
            ),
            health_message: t.ReadonlyOptional(
              t.String({
                description: 'A message describing the health of the connection',
                readOnly: true,
              }),
            ),
            last_checked_at: t.ReadonlyOptional(
              t.Date({ description: 'The timestamp of the last health check', readOnly: true }),
            ),
          },
          { readOnly: true },
        ),
      ),
      configuration: t.Optional(
        t.Object(
          {},
          {
            description:
              "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
          },
        ),
      ),
      secrets: t.Object(
        {},
        {
          description:
            "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
        },
      ),
      teams: t.Optional(
        t.Array(
          t.Object({
            team_id: t.Optional(t.String({ description: 'The ID of the team' })),
            type: t.Optional(t.Literal('team_reference')),
          }),
          { description: 'The teams whose managers are allowed to use or edit this connection' },
        ),
      ),
      apps: t.Optional(
        t.Array(
          t.Object({
            app_id: t.Optional(t.String({ description: 'The ID of the app' })),
            type: t.Optional(t.Literal('pd_app_reference')),
          }),
          { description: 'The app IDs for this connection' },
        ),
      ),
    },
    { description: 'Update a connection for a Workflow Integration' },
  ),
  updateWorkflowIntegrationConnectionResponse400: t.Unknown(),
  updateWorkflowIntegrationConnectionResponse401: t.Unknown(),
  updateWorkflowIntegrationConnectionResponse403: t.Unknown(),
  updateWorkflowIntegrationConnectionResponse404: t.Unknown(),
  updateWorkflowIntegrationConnectionResponse429: t.Unknown(),
} as const

export type WorkflowsModel = {
  [k in keyof typeof WorkflowsModel]: UnwrapSchema<(typeof WorkflowsModel)[k]>
}
