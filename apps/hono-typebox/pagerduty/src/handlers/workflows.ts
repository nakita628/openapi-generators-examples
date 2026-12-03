import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const workflowsHandler = new Hono()
  .get(
    '/workflows/integrations',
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
        cursor: Type.Optional(Type.String()),
        include_deprecated: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/integrations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/integrations/connections',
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
        cursor: Type.Optional(Type.String()),
        name: Type.Optional(Type.String({ examples: ['PagerDuty'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/integrations/:integration_id/connections',
    tbValidator('param', Type.Object({ integration_id: Type.String() })),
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
        cursor: Type.Optional(Type.String()),
        name: Type.Optional(Type.String({ examples: ['PagerDuty'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows/integrations/:integration_id/connections',
    tbValidator('param', Type.Object({ integration_id: Type.String() })),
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
      Type.Object(
        {
          id: Type.Optional(
            Type.String({ description: 'The ID of the connection', readOnly: true }),
          ),
          type: Type.Optional(
            Type.String({ description: 'The type of the connection', readOnly: true }),
          ),
          integration_id: Type.Optional(
            Type.String({
              description: 'The integration ID that this connection is associated with',
              readOnly: true,
            }),
          ),
          name: Type.String({ description: 'The name given to the connection' }),
          service_url: Type.Optional(
            Type.String({
              description: 'The URL of the service that this connection is associated with',
            }),
          ),
          external_id: Type.Optional(
            Type.String({
              description:
                'The ID of the external system that this connection is used to connect to',
            }),
          ),
          external_id_label: Type.Optional(
            Type.String({
              description:
                'The label of the external system that this connection is used to connect to',
            }),
          ),
          scopes: Type.Optional(
            Type.Array(
              Type.String({ description: 'The scopes that this connection has access to' }),
            ),
          ),
          is_default: Type.Optional(
            Type.Boolean({
              description:
                'Whether or not this connection is the default connection for this integration',
            }),
          ),
          health: Type.Optional(
            Type.Object(
              {
                is_healthy: Type.Optional(
                  Type.Boolean({
                    description: 'Whether or not the connection is healthy',
                    readOnly: true,
                  }),
                ),
                health_message: Type.Optional(
                  Type.String({
                    description: 'A message describing the health of the connection',
                    readOnly: true,
                  }),
                ),
                last_checked_at: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description: 'The timestamp of the last health check',
                    readOnly: true,
                  }),
                ),
              },
              { readOnly: true },
            ),
          ),
          configuration: Type.Optional(
            Type.Object(
              {},
              {
                description:
                  "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
              },
            ),
          ),
          secrets: Type.Object(
            {},
            {
              description:
                "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
            },
          ),
          teams: Type.Optional(
            Type.Array(
              Type.Object({
                team_id: Type.Optional(Type.String({ description: 'The ID of the team' })),
                type: Type.Optional(Type.Literal('team_reference')),
              }),
              {
                description: 'The teams whose managers are allowed to use or edit this connection',
              },
            ),
          ),
          apps: Type.Optional(
            Type.Array(
              Type.Object({
                app_id: Type.Optional(Type.String({ description: 'The ID of the app' })),
                type: Type.Optional(Type.Literal('pd_app_reference')),
              }),
              { description: 'The app IDs for this connection' },
            ),
          ),
        },
        { description: 'Create a new connection for a Workflow Integration' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/integrations/:integration_id/connections/:id',
    tbValidator('param', Type.Object({ integration_id: Type.String(), id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workflows/integrations/:integration_id/connections/:id',
    tbValidator('param', Type.Object({ integration_id: Type.String(), id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/workflows/integrations/:integration_id/connections/:id',
    tbValidator('param', Type.Object({ integration_id: Type.String(), id: Type.String() })),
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
      Type.Object(
        {
          id: Type.Optional(
            Type.String({ description: 'The ID of the connection', readOnly: true }),
          ),
          type: Type.Optional(
            Type.String({ description: 'The type of the connection', readOnly: true }),
          ),
          integration_id: Type.Optional(
            Type.String({
              description: 'The integration ID that this connection is associated with',
              readOnly: true,
            }),
          ),
          name: Type.String({ description: 'The name given to the connection' }),
          service_url: Type.Optional(
            Type.String({
              description: 'The URL of the service that this connection is associated with',
            }),
          ),
          external_id: Type.Optional(
            Type.String({
              description:
                'The ID of the external system that this connection is used to connect to',
            }),
          ),
          external_id_label: Type.Optional(
            Type.String({
              description:
                'The label of the external system that this connection is used to connect to',
            }),
          ),
          scopes: Type.Optional(
            Type.Array(
              Type.String({ description: 'The scopes that this connection has access to' }),
            ),
          ),
          is_default: Type.Optional(
            Type.Boolean({
              description:
                'Whether or not this connection is the default connection for this integration',
            }),
          ),
          health: Type.Optional(
            Type.Object(
              {
                is_healthy: Type.Optional(
                  Type.Boolean({
                    description: 'Whether or not the connection is healthy',
                    readOnly: true,
                  }),
                ),
                health_message: Type.Optional(
                  Type.String({
                    description: 'A message describing the health of the connection',
                    readOnly: true,
                  }),
                ),
                last_checked_at: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description: 'The timestamp of the last health check',
                    readOnly: true,
                  }),
                ),
              },
              { readOnly: true },
            ),
          ),
          configuration: Type.Optional(
            Type.Object(
              {},
              {
                description:
                  "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
              },
            ),
          ),
          secrets: Type.Object(
            {},
            {
              description:
                "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
            },
          ),
          teams: Type.Optional(
            Type.Array(
              Type.Object({
                team_id: Type.Optional(Type.String({ description: 'The ID of the team' })),
                type: Type.Optional(Type.Literal('team_reference')),
              }),
              {
                description: 'The teams whose managers are allowed to use or edit this connection',
              },
            ),
          ),
          apps: Type.Optional(
            Type.Array(
              Type.Object({
                app_id: Type.Optional(Type.String({ description: 'The ID of the app' })),
                type: Type.Optional(Type.Literal('pd_app_reference')),
              }),
              { description: 'The app IDs for this connection' },
            ),
          ),
        },
        { description: 'Update a connection for a Workflow Integration' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
