import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const lmHandler = new Hono().get(
  '/lm/family',
  describeRoute({
    description: 'Fetches and outputs metadata for a family from the Tisane language models.',
    operationId: 'getFamilyDetails',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              "Details of the family for 'plot twist'": {
                value: {
                  definition:
                    'a literary technique that introduces a radical change in the direction or expected outcome of the plot in a work of fiction',
                  description: 'plot twist',
                  hypernyms: [
                    [49398, 1],
                    [50078, 1],
                    [49393, 2],
                    [50079, 2],
                    [49327, 3],
                    [10295, 4],
                  ],
                  permId: '',
                  requestId: 'd67becb4-bf42-4ab8-854d-9442d956e43b',
                  wikidata: 'Q1321123',
                  wordnet30: '',
                },
              },
            },
            schema: resolver(
              z.object({
                definition: z
                  .string()
                  .meta({
                    examples: [
                      'a literary technique that introduces a radical change in the direction or expected outcome of the plot in a work of fiction',
                    ],
                  })
                  .exactOptional(),
                description: z
                  .string()
                  .meta({ examples: ['plot twist'] })
                  .exactOptional(),
                hypernyms: z
                  .array(
                    z
                      .array(z.number().meta({ examples: [49398] }))
                      .meta({ examples: [[49398, 1]] }),
                  )
                  .meta({
                    examples: [
                      [
                        [49398, 1],
                        [50078, 1],
                        [49393, 2],
                        [50079, 2],
                        [49327, 3],
                        [10295, 4],
                      ],
                    ],
                  })
                  .exactOptional(),
                permId: z
                  .string()
                  .meta({ examples: [''] })
                  .exactOptional(),
                requestId: z
                  .string()
                  .meta({ examples: ['d67becb4-bf42-4ab8-854d-9442d956e43b'] })
                  .exactOptional(),
                wikidata: z
                  .string()
                  .meta({ examples: ['Q1321123'] })
                  .exactOptional(),
                wordnet30: z
                  .string()
                  .meta({ examples: [''] })
                  .exactOptional(),
              }),
            ),
          },
        },
        description: "Details of the family for 'plot twist'",
      },
    },
    summary: 'Get family details',
    tags: ['Language Model Direct Access'],
  }),
  validator(
    'query',
    z.object({
      id: z
        .string()
        .meta({ examples: ['{family_id}'] })
        .exactOptional(),
    }),
  ),
  validator(
    'header',
    z.object({
      'ocp-apim-subscription-key': z
        .string()
        .meta({ examples: ['{{apiKey}}'] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
