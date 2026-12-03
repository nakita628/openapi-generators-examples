import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  definition: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        'a literary technique that introduces a radical change in the direction or expected outcome of the plot in a work of fiction',
                      ],
                    }),
                  ),
                  description: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['plot twist'] }),
                  ),
                  hypernyms: Schema.optionalKey(
                    Schema.Array(
                      Schema.Array(
                        Schema.Number.annotate({ jsonSchemaExamples: [49398] }),
                      ).annotate({ jsonSchemaExamples: [[49398, 1]] }),
                    ).annotate({
                      jsonSchemaExamples: [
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
                  permId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
                  requestId: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['d67becb4-bf42-4ab8-854d-9442d956e43b'],
                    }),
                  ),
                  wikidata: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Q1321123'] }),
                  ),
                  wordnet30: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: [''] }),
                  ),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{family_id}'] })),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'ocp-apim-subscription-key': Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['{{apiKey}}'] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
