import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const dbaasSettingsOpensearchHandler = new Hono().get(
  '/dbaas-settings-opensearch',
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
                      opensearch: v.pipe(
                        v.partial(
                          v.object({
                            properties: v.object({}),
                            additionalProperties: v.boolean(),
                            type: v.string(),
                            title: v.string(),
                          }),
                        ),
                        v.description('OpenSearch configuration values'),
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
    description: 'Get DBaaS OpenSearch settings',
    summary: 'Get DBaaS OpenSearch settings',
    operationId: 'get-dbaas-settings-opensearch',
  }),
  (c) => { throw new Error('Not implemented') },
)
