import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                'definition?': 'string',
                'description?': 'string',
                'hypernyms?': 'number[][]',
                'permId?': 'string',
                'requestId?': 'string',
                'wikidata?': 'string',
                'wordnet30?': 'string',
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
  validator('query', type({ 'id?': 'string' })),
  validator('header', type({ 'ocp-apim-subscription-key?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
