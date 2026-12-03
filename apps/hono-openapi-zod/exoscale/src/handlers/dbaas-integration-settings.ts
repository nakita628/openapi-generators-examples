import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                settings: z
                  .object({
                    properties: z.object({}).exactOptional(),
                    additionalProperties: z.boolean().exactOptional(),
                    type: z.string().exactOptional(),
                    title: z.string().exactOptional(),
                  })
                  .meta({
                    description:
                      'The JSON schema representing the settings for the given integration type, source, and destination service types.',
                  })
                  .exactOptional(),
              }),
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
    z.object({
      'integration-type': z.string(),
      'source-type': z.string(),
      'dest-type': z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
