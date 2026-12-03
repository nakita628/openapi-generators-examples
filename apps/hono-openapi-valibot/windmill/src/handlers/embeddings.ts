import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.array(
                v.object({
                  ask_id: v.number(),
                  id: v.number(),
                  version_id: v.number(),
                  summary: v.string(),
                  description: v.optional(v.string()),
                  app: v.string(),
                  kind: HubScriptKindSchema,
                  score: v.number(),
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
    v.object({
      text: v.string(),
      kind: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      app: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
