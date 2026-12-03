import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ path: 'string' })),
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
                type({
                  content: 'string',
                  'lockfile?': 'string',
                  'schema?': 'unknown',
                  language: 'string',
                  'summary?': 'string',
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ path: 'string' })),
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
          content: { 'application/json': { schema: resolver(type({ success: 'boolean' })) } },
        },
      },
    }),
    validator('param', type({ path: 'string' })),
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
                type({
                  'asks?': type(
                    type({
                      id: 'number',
                      ask_id: 'number',
                      summary: 'string',
                      'description?': 'string | null',
                      app: 'string',
                      version_id: 'number',
                      kind: HubScriptKindSchema,
                      votes: 'number',
                      views: 'number',
                    }),
                  ).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'app?': 'string',
        'kind?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
