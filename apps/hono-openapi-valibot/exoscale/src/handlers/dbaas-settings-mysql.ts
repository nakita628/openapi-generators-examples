import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const dbaasSettingsMysqlHandler = new Hono().get(
  '/dbaas-settings-mysql',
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
                      mysql: v.pipe(
                        v.partial(
                          v.object({
                            properties: v.object({}),
                            additionalProperties: v.boolean(),
                            type: v.string(),
                            title: v.string(),
                          }),
                        ),
                        v.description('mysql.conf configuration values'),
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
    description: 'Get DBaaS MySQL settings',
    summary: 'Get DBaaS MySQL settings',
    operationId: 'get-dbaas-settings-mysql',
  }),
  (c) => { throw new Error('Not implemented') },
)
