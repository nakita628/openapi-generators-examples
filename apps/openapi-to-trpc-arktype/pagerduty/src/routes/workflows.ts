import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CursorPaginationSchema,
  WorkflowIntegrationConnectionSchema,
  WorkflowIntegrationSchema,
} from '../components'

const t = initTRPC.create()

export const workflowsRouter = t.router({
  getWorkflowsIntegrations: t.procedure
    .input(
      type({ 'limit?': 'number.integer', 'cursor?': 'string', 'include_deprecated?': 'boolean' }),
    )
    .output(
      type(CursorPaginationSchema).and(
        type({
          integrations: type(WorkflowIntegrationSchema).array(),
          'limit?': 'number.integer',
          'next_cursor?': 'string | null',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsIntegrationsId: t.procedure
    .input(type({ id: 'string' }))
    .output(WorkflowIntegrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsIntegrationsConnections: t.procedure
    .input(type({ 'limit?': 'number.integer', 'cursor?': 'string', 'name?': 'string' }))
    .output(
      type(CursorPaginationSchema).and(
        type({
          connections: type(WorkflowIntegrationConnectionSchema).array(),
          'limit?': 'number.integer',
          'next_cursor?': 'string | null',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsIntegrationsIntegrationIdConnections: t.procedure
    .input(
      type({
        integration_id: 'string',
        'limit?': 'number.integer',
        'cursor?': 'string',
        'name?': 'string',
      }),
    )
    .output(
      type(CursorPaginationSchema).and(
        type({
          connections: type(WorkflowIntegrationConnectionSchema).array(),
          'limit?': 'number.integer',
          'next_cursor?': 'string | null',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkflowsIntegrationsIntegrationIdConnections: t.procedure
    .input(
      type({
        integration_id: 'string',
        'id?': type('string').describe('The ID of the connection'),
        'type?': type('string').describe('The type of the connection'),
        name: type('string').describe('The name given to the connection'),
        'service_url?': type('string').describe(
          'The URL of the service that this connection is associated with',
        ),
        'external_id?': type('string').describe(
          'The ID of the external system that this connection is used to connect to',
        ),
        'external_id_label?': type('string').describe(
          'The label of the external system that this connection is used to connect to',
        ),
        'scopes?': type(
          type('string').describe('The scopes that this connection has access to'),
        ).array(),
        'is_default?': type('boolean').describe(
          'Whether or not this connection is the default connection for this integration',
        ),
        'health?': type({
          'is_healthy?': type('boolean').describe('Whether or not the connection is healthy'),
          'health_message?': type('string').describe(
            'A message describing the health of the connection',
          ),
          'last_checked_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The timestamp of the last health check'),
        }),
        'configuration?': type({}).describe(
          "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
        ),
        secrets: type({}).describe(
          "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
        ),
        'teams?': type(
          type({
            'team_id?': type('string').describe('The ID of the team'),
            'type?': "'team_reference'",
          }),
        )
          .array()
          .describe('The teams whose managers are allowed to use or edit this connection'),
        'apps?': type(
          type({
            'app_id?': type('string').describe('The ID of the app'),
            'type?': "'pd_app_reference'",
          }),
        )
          .array()
          .describe('The app IDs for this connection'),
      }),
    )
    .output(WorkflowIntegrationConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsIntegrationsIntegrationIdConnectionsId: t.procedure
    .input(type({ integration_id: 'string', id: 'string' }))
    .output(WorkflowIntegrationConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkflowsIntegrationsIntegrationIdConnectionsId: t.procedure
    .input(type({ integration_id: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWorkflowsIntegrationsIntegrationIdConnectionsId: t.procedure
    .input(
      type({
        integration_id: 'string',
        id: 'string',
        'type?': type('string').describe('The type of the connection'),
        name: type('string').describe('The name given to the connection'),
        'service_url?': type('string').describe(
          'The URL of the service that this connection is associated with',
        ),
        'external_id?': type('string').describe(
          'The ID of the external system that this connection is used to connect to',
        ),
        'external_id_label?': type('string').describe(
          'The label of the external system that this connection is used to connect to',
        ),
        'scopes?': type(
          type('string').describe('The scopes that this connection has access to'),
        ).array(),
        'is_default?': type('boolean').describe(
          'Whether or not this connection is the default connection for this integration',
        ),
        'health?': type({
          'is_healthy?': type('boolean').describe('Whether or not the connection is healthy'),
          'health_message?': type('string').describe(
            'A message describing the health of the connection',
          ),
          'last_checked_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The timestamp of the last health check'),
        }),
        'configuration?': type({}).describe(
          "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
        ),
        secrets: type({}).describe(
          "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
        ),
        'teams?': type(
          type({
            'team_id?': type('string').describe('The ID of the team'),
            'type?': "'team_reference'",
          }),
        )
          .array()
          .describe('The teams whose managers are allowed to use or edit this connection'),
        'apps?': type(
          type({
            'app_id?': type('string').describe('The ID of the app'),
            'type?': "'pd_app_reference'",
          }),
        )
          .array()
          .describe('The app IDs for this connection'),
      }),
    )
    .output(WorkflowIntegrationConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
