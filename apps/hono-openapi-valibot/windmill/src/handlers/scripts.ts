import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'text/plain': { schema: resolver(v.string()) } },
        },
      },
    }),
    validator('param', v.object({ path: v.string() })),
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
                v.object({
                  content: v.string(),
                  lockfile: v.optional(v.string()),
                  schema: v.optional(v.any()),
                  language: v.string(),
                  summary: v.optional(v.string()),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ path: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.object({ success: v.boolean() })) } },
        },
      },
    }),
    validator('param', v.object({ path: v.string() })),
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
                v.partial(
                  v.object({
                    asks: v.array(
                      v.object({
                        id: v.number(),
                        ask_id: v.number(),
                        summary: v.string(),
                        description: v.optional(v.nullable(v.string())),
                        app: v.string(),
                        version_id: v.number(),
                        kind: HubScriptKindSchema,
                        votes: v.number(),
                        views: v.number(),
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
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          app: v.string(),
          kind: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
