import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { HubScriptKindSchema } from '../components'

export const scriptsHandler = new Hono()
  .get(
    '/scripts/hub/get/:path',
    describeRoute({
      summary: 'get hub script content by path',
      operationId: 'getHubScriptContentByPath',
      tags: ['script'],
      responses: {
        '200': {
          description: 'script details',
          content: { 'text/plain': { schema: resolver(z.string()) } },
        },
      },
    }),
    validator('param', z.object({ path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/hub/get_full/:path',
    describeRoute({
      summary: 'get full hub script by path',
      operationId: 'getHubScriptByPath',
      tags: ['script'],
      responses: {
        '200': {
          description: 'script details',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  content: z.string(),
                  lockfile: z.string().exactOptional(),
                  schema: z.any().exactOptional(),
                  language: z.string(),
                  summary: z.string().exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/hub/pick/:path',
    describeRoute({
      summary: 'record hub script pick',
      operationId: 'pickHubScriptByPath',
      tags: ['script'],
      responses: {
        '200': {
          description: 'script pick recorded',
          content: { 'application/json': { schema: resolver(z.object({ success: z.boolean() })) } },
        },
      },
    }),
    validator('param', z.object({ path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/hub/top',
    describeRoute({
      summary: 'get top hub scripts',
      operationId: 'getTopHubScripts',
      tags: ['script'],
      responses: {
        '200': {
          description: 'hub scripts list',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  asks: z
                    .array(
                      z.object({
                        id: z.number(),
                        ask_id: z.number(),
                        summary: z.string(),
                        description: z.string().nullable().exactOptional(),
                        app: z.string(),
                        version_id: z.number(),
                        kind: HubScriptKindSchema,
                        votes: z.number(),
                        views: z.number(),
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
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        app: z.string().exactOptional(),
        kind: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
