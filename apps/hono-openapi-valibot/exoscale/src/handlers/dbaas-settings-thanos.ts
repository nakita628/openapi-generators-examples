import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const dbaasSettingsThanosHandler = new Hono().get(
  '/dbaas-settings-thanos',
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
                      thanos: v.pipe(
                        v.partial(
                          v.object({
                            properties: v.object({}),
                            additionalProperties: v.boolean(),
                            type: v.string(),
                            title: v.string(),
                          }),
                        ),
                        v.description('Thanos configuration values'),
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
    description: 'Get DBaaS Thanos settings',
    summary: 'Get DBaaS Thanos settings',
    operationId: 'get-dbaas-settings-thanos',
  }),
  (c) => { throw new Error('Not implemented') },
)
