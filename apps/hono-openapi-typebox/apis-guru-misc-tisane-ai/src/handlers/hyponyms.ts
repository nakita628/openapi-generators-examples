import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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

export const hyponymsHandler = new Hono().get(
  '/hyponyms',
  describeRoute({
    description:
      'Lists all hyponyms related to a family. A hyponym is a child concent. E.g. "truck" is a hypernym of "vehicle".',
    operationId: 'listHyponyms',
    responses: {
      '200': {
        content: { 'text/plain': { examples: { response: { value: '' } } } },
        description: 'response',
      },
    },
    summary: 'List hyponyms',
    tags: ['Language Model Direct Access'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        family: Type.Optional(Type.String({ examples: ['{family_id}'] })),
        maxLevel: Type.Optional(Type.String({ examples: ['{max_number_of_levels}'] })),
      }),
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
