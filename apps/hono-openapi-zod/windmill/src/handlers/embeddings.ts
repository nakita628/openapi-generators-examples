import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.array(
                z.object({
                  ask_id: z.number(),
                  id: z.number(),
                  version_id: z.number(),
                  summary: z.string(),
                  description: z.string().exactOptional(),
                  app: z.string(),
                  kind: HubScriptKindSchema,
                  score: z.number(),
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
    z.object({
      text: z.string(),
      kind: z.string().exactOptional(),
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
