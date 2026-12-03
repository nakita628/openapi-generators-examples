import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { BadRequestResponse, UnauthorizedResponse } from '../components'

export const scriptsHandler = new Hono().get(
  '/scripts/config',
  describeRoute({
    summary: 'Get scripts configuration',
    description: 'Return the configuration for all integration functions.',
    responses: {
      '200': {
        description: 'Successfully returned integration functions config',
        content: {
          'application/json': {
            schema: resolver(
              type({
                'providerConfigKey?': 'string',
                'syncs?': type(
                  type({
                    'id?': 'number',
                    'name?': 'string',
                    'enabled?': 'boolean',
                    'type?': 'string',
                    'json_schema?': type({}),
                    'runs?': 'string',
                    'track_deletes?': 'boolean',
                    'auto_start?': 'boolean',
                    'last_deployed?': 'string',
                    'is_public?': 'boolean',
                    'pre_built?': 'boolean',
                    'version?': 'string',
                    'attributes?': type({}),
                    'input?': type({}),
                    'returns?': 'string[]',
                    'description?': 'string',
                    'scopes?': 'string[]',
                    'endpoints?': type(type({})).array(),
                    'webhookSubscriptions?': 'string[]',
                    'models?': type(type({ name: 'string', 'fields?': 'unknown[]' })).array(),
                  }),
                ).array(),
                'actions?': type(
                  type({
                    'id?': 'number',
                    'name?': 'string',
                    'type?': 'string',
                    'last_deployed?': 'string',
                    'is_public?': 'boolean',
                    'pre_built?': 'boolean',
                    'version?': 'string',
                    'attributes?': type({}),
                    'input?': type({}),
                    'returns?': type({}),
                    'description?': 'string',
                    'scopes?': 'string[]',
                    'endpoints?': type(type({})).array(),
                    'models?': type(type({ name: 'string', 'fields?': 'unknown[]' })).array(),
                  }),
                )
                  .array()
                  .describe(
                    'Deprecated action definitions. Use tools for new on-demand functions.',
                  ),
                'on-events?': 'string[]',
                'provider?': 'string',
              }),
            ),
          },
        },
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
    },
  }),
  validator('query', type({ 'format?': "'nango' | 'openai'" })),
  (c) => { throw new Error('Not implemented') },
)
