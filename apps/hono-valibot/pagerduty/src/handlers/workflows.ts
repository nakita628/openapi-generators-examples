import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const workflowsHandler = new Hono()
  .get(
    '/workflows/integrations',
    sValidator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
        include_deprecated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/integrations/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/integrations/connections',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          cursor: v.string(),
          name: v.pipe(v.string(), v.metadata({ examples: ['PagerDuty'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/integrations/:integration_id/connections',
    sValidator('param', v.object({ integration_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          cursor: v.string(),
          name: v.pipe(v.string(), v.metadata({ examples: ['PagerDuty'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows/integrations/:integration_id/connections',
    sValidator('param', v.object({ integration_id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          id: v.optional(
            v.pipe(
              v.string(),
              v.description('The ID of the connection'),
              v.metadata({ readOnly: true }),
            ),
          ),
          type: v.optional(
            v.pipe(
              v.string(),
              v.description('The type of the connection'),
              v.metadata({ readOnly: true }),
            ),
          ),
          integration_id: v.optional(
            v.pipe(
              v.string(),
              v.description('The integration ID that this connection is associated with'),
              v.metadata({ readOnly: true }),
            ),
          ),
          name: v.pipe(v.string(), v.description('The name given to the connection')),
          service_url: v.optional(
            v.pipe(
              v.string(),
              v.description('The URL of the service that this connection is associated with'),
            ),
          ),
          external_id: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The ID of the external system that this connection is used to connect to',
              ),
            ),
          ),
          external_id_label: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The label of the external system that this connection is used to connect to',
              ),
            ),
          ),
          scopes: v.optional(
            v.array(
              v.pipe(v.string(), v.description('The scopes that this connection has access to')),
            ),
          ),
          is_default: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether or not this connection is the default connection for this integration',
              ),
            ),
          ),
          health: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  is_healthy: v.pipe(
                    v.boolean(),
                    v.description('Whether or not the connection is healthy'),
                    v.metadata({ readOnly: true }),
                  ),
                  health_message: v.pipe(
                    v.string(),
                    v.description('A message describing the health of the connection'),
                    v.metadata({ readOnly: true }),
                  ),
                  last_checked_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('The timestamp of the last health check'),
                    v.metadata({ readOnly: true }),
                  ),
                }),
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          configuration: v.optional(
            v.pipe(
              v.object({}),
              v.description(
                "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
              ),
            ),
          ),
          secrets: v.pipe(
            v.object({}),
            v.description(
              "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
            ),
          ),
          teams: v.optional(
            v.pipe(
              v.array(
                v.partial(
                  v.object({
                    team_id: v.pipe(v.string(), v.description('The ID of the team')),
                    type: v.literal('team_reference'),
                  }),
                ),
              ),
              v.description('The teams whose managers are allowed to use or edit this connection'),
            ),
          ),
          apps: v.optional(
            v.pipe(
              v.array(
                v.partial(
                  v.object({
                    app_id: v.pipe(v.string(), v.description('The ID of the app')),
                    type: v.literal('pd_app_reference'),
                  }),
                ),
              ),
              v.description('The app IDs for this connection'),
            ),
          ),
        }),
        v.description('Create a new connection for a Workflow Integration'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/integrations/:integration_id/connections/:id',
    sValidator('param', v.object({ integration_id: v.string(), id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workflows/integrations/:integration_id/connections/:id',
    sValidator('param', v.object({ integration_id: v.string(), id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/workflows/integrations/:integration_id/connections/:id',
    sValidator('param', v.object({ integration_id: v.string(), id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          id: v.optional(
            v.pipe(
              v.string(),
              v.description('The ID of the connection'),
              v.metadata({ readOnly: true }),
            ),
          ),
          type: v.optional(
            v.pipe(
              v.string(),
              v.description('The type of the connection'),
              v.metadata({ readOnly: true }),
            ),
          ),
          integration_id: v.optional(
            v.pipe(
              v.string(),
              v.description('The integration ID that this connection is associated with'),
              v.metadata({ readOnly: true }),
            ),
          ),
          name: v.pipe(v.string(), v.description('The name given to the connection')),
          service_url: v.optional(
            v.pipe(
              v.string(),
              v.description('The URL of the service that this connection is associated with'),
            ),
          ),
          external_id: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The ID of the external system that this connection is used to connect to',
              ),
            ),
          ),
          external_id_label: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The label of the external system that this connection is used to connect to',
              ),
            ),
          ),
          scopes: v.optional(
            v.array(
              v.pipe(v.string(), v.description('The scopes that this connection has access to')),
            ),
          ),
          is_default: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether or not this connection is the default connection for this integration',
              ),
            ),
          ),
          health: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  is_healthy: v.pipe(
                    v.boolean(),
                    v.description('Whether or not the connection is healthy'),
                    v.metadata({ readOnly: true }),
                  ),
                  health_message: v.pipe(
                    v.string(),
                    v.description('A message describing the health of the connection'),
                    v.metadata({ readOnly: true }),
                  ),
                  last_checked_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('The timestamp of the last health check'),
                    v.metadata({ readOnly: true }),
                  ),
                }),
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          configuration: v.optional(
            v.pipe(
              v.object({}),
              v.description(
                "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
              ),
            ),
          ),
          secrets: v.pipe(
            v.object({}),
            v.description(
              "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
            ),
          ),
          teams: v.optional(
            v.pipe(
              v.array(
                v.partial(
                  v.object({
                    team_id: v.pipe(v.string(), v.description('The ID of the team')),
                    type: v.literal('team_reference'),
                  }),
                ),
              ),
              v.description('The teams whose managers are allowed to use or edit this connection'),
            ),
          ),
          apps: v.optional(
            v.pipe(
              v.array(
                v.partial(
                  v.object({
                    app_id: v.pipe(v.string(), v.description('The ID of the app')),
                    type: v.literal('pd_app_reference'),
                  }),
                ),
              ),
              v.description('The app IDs for this connection'),
            ),
          ),
        }),
        v.description('Update a connection for a Workflow Integration'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
