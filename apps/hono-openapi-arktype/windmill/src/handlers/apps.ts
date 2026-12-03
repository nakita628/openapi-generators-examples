import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const appsHandler = new Hono()
  .get(
    '/apps/hub/list',
    describeRoute({
      summary: 'list all hub apps',
      operationId: 'listHubApps',
      tags: ['app'],
      responses: {
        '200': {
          description: 'hub apps list',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'apps?': type(
                    type({
                      id: 'number',
                      app_id: 'number',
                      summary: 'string',
                      apps: 'string[]',
                      approved: 'boolean',
                      votes: 'number',
                    }),
                  ).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/hub/get/:id',
    describeRoute({
      summary: 'get hub app by id',
      operationId: 'getHubAppById',
      tags: ['app'],
      responses: {
        '200': {
          description: 'app',
          content: {
            'application/json': {
              schema: resolver(type({ app: type({ summary: 'string', value: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/hub/get_raw/:id',
    describeRoute({
      summary: 'get hub raw app by id',
      operationId: 'getHubRawAppById',
      tags: ['app'],
      responses: {
        '200': {
          description: 'raw app',
          content: {
            'application/json': {
              schema: resolver(type({ app: type({ summary: 'string', value: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
