import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.partial(
                  v.object({
                    apps: v.array(
                      v.object({
                        id: v.number(),
                        app_id: v.number(),
                        summary: v.string(),
                        apps: v.array(v.string()),
                        approved: v.boolean(),
                        votes: v.number(),
                      }),
                    ),
                  }),
                ),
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
              schema: resolver(
                v.object({ app: v.object({ summary: v.string(), value: v.any() }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
              schema: resolver(
                v.object({ app: v.object({ summary: v.string(), value: v.any() }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
