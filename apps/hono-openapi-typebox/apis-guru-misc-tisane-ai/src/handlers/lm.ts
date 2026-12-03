import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              toStandardSchemaV1(
                Type.Object({
                  definition: Type.Optional(
                    Type.String({
                      examples: [
                        'a literary technique that introduces a radical change in the direction or expected outcome of the plot in a work of fiction',
                      ],
                    }),
                  ),
                  description: Type.Optional(Type.String({ examples: ['plot twist'] })),
                  hypernyms: Type.Optional(
                    Type.Array(
                      Type.Array(Type.Number({ examples: [49398] }), { examples: [[49398, 1]] }),
                      {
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
                      },
                    ),
                  ),
                  permId: Type.Optional(Type.String({ examples: [''] })),
                  requestId: Type.Optional(
                    Type.String({ examples: ['d67becb4-bf42-4ab8-854d-9442d956e43b'] }),
                  ),
                  wikidata: Type.Optional(Type.String({ examples: ['Q1321123'] })),
                  wordnet30: Type.Optional(Type.String({ examples: [''] })),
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
    toStandardSchemaV1(
      Type.Object({ id: Type.Optional(Type.String({ examples: ['{family_id}'] })) }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'ocp-apim-subscription-key': Type.Optional(Type.String({ examples: ['{{apiKey}}'] })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
