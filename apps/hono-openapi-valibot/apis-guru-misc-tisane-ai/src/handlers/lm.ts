import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  definition: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'a literary technique that introduces a radical change in the direction or expected outcome of the plot in a work of fiction',
                      ],
                    }),
                  ),
                  description: v.pipe(v.string(), v.metadata({ examples: ['plot twist'] })),
                  hypernyms: v.pipe(
                    v.array(
                      v.pipe(
                        v.array(v.pipe(v.number(), v.metadata({ examples: [49398] }))),
                        v.metadata({ examples: [[49398, 1]] }),
                      ),
                    ),
                    v.metadata({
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
                    }),
                  ),
                  permId: v.pipe(v.string(), v.metadata({ examples: [''] })),
                  requestId: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['d67becb4-bf42-4ab8-854d-9442d956e43b'] }),
                  ),
                  wikidata: v.pipe(v.string(), v.metadata({ examples: ['Q1321123'] })),
                  wordnet30: v.pipe(v.string(), v.metadata({ examples: [''] })),
                }),
              ),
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
    v.partial(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['{family_id}'] })) })),
  ),
  validator(
    'header',
    v.partial(
      v.object({
        'ocp-apim-subscription-key': v.pipe(v.string(), v.metadata({ examples: ['{{apiKey}}'] })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
