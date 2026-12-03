import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const workflowsHandler = new Hono()
  .get(
    '/workflows/integrations',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': 'string',
        'include_deprecated?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/integrations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/integrations/connections',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': 'string',
        'name?': 'string',
      }),
    ),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/integrations/:integration_id/connections',
    sValidator('param', type({ integration_id: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': 'string',
        'name?': 'string',
      }),
    ),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows/integrations/:integration_id/connections',
    sValidator('param', type({ integration_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        'id?': type('string').describe('The ID of the connection'),
        'type?': type('string').describe('The type of the connection'),
        'integration_id?': type('string').describe(
          'The integration ID that this connection is associated with',
        ),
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
      }).describe('Create a new connection for a Workflow Integration'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/integrations/:integration_id/connections/:id',
    sValidator('param', type({ integration_id: 'string', id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workflows/integrations/:integration_id/connections/:id',
    sValidator('param', type({ integration_id: 'string', id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/workflows/integrations/:integration_id/connections/:id',
    sValidator('param', type({ integration_id: 'string', id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        'id?': type('string').describe('The ID of the connection'),
        'type?': type('string').describe('The type of the connection'),
        'integration_id?': type('string').describe(
          'The integration ID that this connection is associated with',
        ),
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
      }).describe('Update a connection for a Workflow Integration'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
