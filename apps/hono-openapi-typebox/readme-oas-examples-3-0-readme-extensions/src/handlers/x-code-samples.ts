import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { TagSchema } from '../components'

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

export const xCodeSamplesHandler = new Hono()
  .get(
    '/x-code-samples',
    describeRoute({
      operationId: 'x-code-samples',
      summary: 'Custom code samples with the "x-code-samples" extension',
      description:
        'This is a demonstration of our handling of our `x-code-samples` extension.\n\n> If this is present alongside `x-readme.code-samples` then the `x-readme.code-samples` extension will take precedence over this extension.\n\nhttps://docs.readme.com/docs/openapi-extensions#custom-code-samples',
      tags: ['Custom code samples'],
      responses: { '200': { description: 'OK' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/x-code-samples',
    describeRoute({
      operationId: 'x-readme_code-samples',
      summary: 'Custom code samples with the "x-readme.code-samples" extension',
      description:
        'This is a demonstration of our handling of our `x-readme.code-samples` extension.\n\nhttps://docs.readme.com/docs/openapi-extensions#custom-code-samples',
      tags: ['Custom code samples'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              examples: {
                TestExample: {
                  summary: 'An example of a cat',
                  value: {
                    name: 'Fluffy',
                    petType: 'Cat',
                    color: 'White',
                    gender: 'male',
                    breed: 'Persian',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              examples: {
                curlExample: {
                  summary: 'An example of a cat',
                  value: { missing: "can't find your stuff dawg" },
                },
              },
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(TagSchema)),
    (c) => { throw new Error('Not implemented') },
  )
