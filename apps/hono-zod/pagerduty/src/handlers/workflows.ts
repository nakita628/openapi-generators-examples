import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const workflowsHandler = new Hono()
  .get(
    '/workflows/integrations',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        include_deprecated: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/integrations/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/integrations/connections',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['PagerDuty'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/integrations/:integration_id/connections',
    sValidator('param', z.object({ integration_id: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['PagerDuty'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows/integrations/:integration_id/connections',
    sValidator('param', z.object({ integration_id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          id: z
            .string()
            .meta({ description: 'The ID of the connection', readOnly: true })
            .exactOptional(),
          type: z
            .string()
            .meta({ description: 'The type of the connection', readOnly: true })
            .exactOptional(),
          integration_id: z
            .string()
            .meta({
              description: 'The integration ID that this connection is associated with',
              readOnly: true,
            })
            .exactOptional(),
          name: z.string().meta({ description: 'The name given to the connection' }),
          service_url: z
            .string()
            .meta({ description: 'The URL of the service that this connection is associated with' })
            .exactOptional(),
          external_id: z
            .string()
            .meta({
              description:
                'The ID of the external system that this connection is used to connect to',
            })
            .exactOptional(),
          external_id_label: z
            .string()
            .meta({
              description:
                'The label of the external system that this connection is used to connect to',
            })
            .exactOptional(),
          scopes: z
            .array(
              z.string().meta({ description: 'The scopes that this connection has access to' }),
            )
            .exactOptional(),
          is_default: z
            .boolean()
            .meta({
              description:
                'Whether or not this connection is the default connection for this integration',
            })
            .exactOptional(),
          health: z
            .object({
              is_healthy: z
                .boolean()
                .meta({ description: 'Whether or not the connection is healthy', readOnly: true })
                .exactOptional(),
              health_message: z
                .string()
                .meta({
                  description: 'A message describing the health of the connection',
                  readOnly: true,
                })
                .exactOptional(),
              last_checked_at: z.iso
                .datetime({ offset: true })
                .meta({ description: 'The timestamp of the last health check', readOnly: true })
                .exactOptional(),
            })
            .meta({ readOnly: true })
            .exactOptional(),
          configuration: z
            .object({})
            .meta({
              description:
                "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
            })
            .exactOptional(),
          secrets: z
            .object({})
            .meta({
              description:
                "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
            }),
          teams: z
            .array(
              z.object({
                team_id: z.string().meta({ description: 'The ID of the team' }).exactOptional(),
                type: z.literal('team_reference').exactOptional(),
              }),
            )
            .meta({
              description: 'The teams whose managers are allowed to use or edit this connection',
            })
            .exactOptional(),
          apps: z
            .array(
              z.object({
                app_id: z.string().meta({ description: 'The ID of the app' }).exactOptional(),
                type: z.literal('pd_app_reference').exactOptional(),
              }),
            )
            .meta({ description: 'The app IDs for this connection' })
            .exactOptional(),
        })
        .meta({ description: 'Create a new connection for a Workflow Integration' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/integrations/:integration_id/connections/:id',
    sValidator('param', z.object({ integration_id: z.string(), id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workflows/integrations/:integration_id/connections/:id',
    sValidator('param', z.object({ integration_id: z.string(), id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/workflows/integrations/:integration_id/connections/:id',
    sValidator('param', z.object({ integration_id: z.string(), id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          id: z
            .string()
            .meta({ description: 'The ID of the connection', readOnly: true })
            .exactOptional(),
          type: z
            .string()
            .meta({ description: 'The type of the connection', readOnly: true })
            .exactOptional(),
          integration_id: z
            .string()
            .meta({
              description: 'The integration ID that this connection is associated with',
              readOnly: true,
            })
            .exactOptional(),
          name: z.string().meta({ description: 'The name given to the connection' }),
          service_url: z
            .string()
            .meta({ description: 'The URL of the service that this connection is associated with' })
            .exactOptional(),
          external_id: z
            .string()
            .meta({
              description:
                'The ID of the external system that this connection is used to connect to',
            })
            .exactOptional(),
          external_id_label: z
            .string()
            .meta({
              description:
                'The label of the external system that this connection is used to connect to',
            })
            .exactOptional(),
          scopes: z
            .array(
              z.string().meta({ description: 'The scopes that this connection has access to' }),
            )
            .exactOptional(),
          is_default: z
            .boolean()
            .meta({
              description:
                'Whether or not this connection is the default connection for this integration',
            })
            .exactOptional(),
          health: z
            .object({
              is_healthy: z
                .boolean()
                .meta({ description: 'Whether or not the connection is healthy', readOnly: true })
                .exactOptional(),
              health_message: z
                .string()
                .meta({
                  description: 'A message describing the health of the connection',
                  readOnly: true,
                })
                .exactOptional(),
              last_checked_at: z.iso
                .datetime({ offset: true })
                .meta({ description: 'The timestamp of the last health check', readOnly: true })
                .exactOptional(),
            })
            .meta({ readOnly: true })
            .exactOptional(),
          configuration: z
            .object({})
            .meta({
              description:
                "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
            })
            .exactOptional(),
          secrets: z
            .object({})
            .meta({
              description:
                "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
            }),
          teams: z
            .array(
              z.object({
                team_id: z.string().meta({ description: 'The ID of the team' }).exactOptional(),
                type: z.literal('team_reference').exactOptional(),
              }),
            )
            .meta({
              description: 'The teams whose managers are allowed to use or edit this connection',
            })
            .exactOptional(),
          apps: z
            .array(
              z.object({
                app_id: z.string().meta({ description: 'The ID of the app' }).exactOptional(),
                type: z.literal('pd_app_reference').exactOptional(),
              }),
            )
            .meta({ description: 'The app IDs for this connection' })
            .exactOptional(),
        })
        .meta({ description: 'Update a connection for a Workflow Integration' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
