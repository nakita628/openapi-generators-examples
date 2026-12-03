import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { HubScriptKindSchema } from '../components'

export const embeddingsHandler = new Hono().get(
  '/embeddings/query_hub_scripts',
  describeRoute({
    summary: 'query hub scripts by similarity',
    operationId: 'queryHubScripts',
    tags: ['script'],
    responses: {
      '200': {
        description: 'script details',
        content: {
          'application/json': {
            schema: resolver(
              type(
                type({
                  ask_id: 'number',
                  id: 'number',
                  version_id: 'number',
                  summary: 'string',
                  'description?': 'string',
                  app: 'string',
                  kind: HubScriptKindSchema,
                  score: 'number',
                }),
              ).array(),
            ),
          },
        },
      },
    },
  }),
  validator(
    'query',
    type({
      text: 'string',
      'kind?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'app?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
