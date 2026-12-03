import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const dbaasSettingsValkeyHandler = new Hono().get(
  '/dbaas-settings-valkey',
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
                  settings: v.partial(
                    v.object({
                      valkey: v.pipe(
                        v.partial(
                          v.object({
                            properties: v.object({}),
                            additionalProperties: v.boolean(),
                            type: v.string(),
                            title: v.string(),
                          }),
                        ),
                        v.description('Valkey configuration values'),
                      ),
                    }),
                  ),
                }),
              ),
            ),
          },
        },
      },
    },
    description: 'Returns the default settings for Valkey.',
    summary: 'Get DBaaS Valkey settings',
    operationId: 'get-dbaas-settings-valkey',
  }),
  (c) => { throw new Error('Not implemented') },
)
