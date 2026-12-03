import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const dbaasIntegrationSettingsHandler = new Hono().get(
  '/dbaas-integration-settings/:integration-type/:source-type/:dest-type',
  describeRoute({
    tags: ['dbaas'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  settings: v.pipe(
                    v.partial(
                      v.object({
                        properties: v.object({}),
                        additionalProperties: v.boolean(),
                        type: v.string(),
                        title: v.string(),
                      }),
                    ),
                    v.description(
                      'The JSON schema representing the settings for the given integration type, source, and destination service types.',
                    ),
                  ),
                }),
              ),
            ),
          },
        },
      },
    },
    description: '[BETA] Get DBaaS integration settings',
    summary: '',
    operationId: 'list-dbaas-integration-settings',
  }),
  validator(
    'param',
    v.object({
      'integration-type': v.string(),
      'source-type': v.string(),
      'dest-type': v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
