import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  apps: z
                    .array(
                      z.object({
                        id: z.number(),
                        app_id: z.number(),
                        summary: z.string(),
                        apps: z.array(z.string()),
                        approved: z.boolean(),
                        votes: z.number(),
                      }),
                    )
                    .exactOptional(),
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
              schema: resolver(
                z.object({ app: z.object({ summary: z.string(), value: z.any() }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
                z.object({ app: z.object({ summary: z.string(), value: z.any() }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
