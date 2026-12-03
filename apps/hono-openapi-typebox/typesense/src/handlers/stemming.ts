import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ApiResponseSchema, StemmingDictionarySchema } from '../components'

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

export const stemmingHandler = new Hono()
  .get(
    '/stemming/dictionaries',
    describeRoute({
      tags: ['stemming'],
      summary: 'List all stemming dictionaries',
      description: 'Retrieve a list of all available stemming dictionaries.',
      operationId: 'listStemmingDictionaries',
      responses: {
        '200': {
          description: 'List of all dictionaries',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    dictionaries: Type.Optional(
                      Type.Array(Type.String(), {
                        examples: [['irregular-plurals', 'company-terms']],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stemming/dictionaries/:dictionaryId',
    describeRoute({
      tags: ['stemming'],
      summary: 'Retrieve a stemming dictionary',
      description: 'Fetch details of a specific stemming dictionary.',
      operationId: 'getStemmingDictionary',
      responses: {
        '200': {
          description: 'Stemming dictionary details',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StemmingDictionarySchema)) },
          },
        },
        '404': {
          description: 'Dictionary not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dictionaryId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stemming/dictionaries/import',
    describeRoute({
      tags: ['stemming'],
      summary: 'Import a stemming dictionary',
      description:
        'Upload a JSONL file containing word mappings to create or update a stemming dictionary.',
      operationId: 'importStemmingDictionary',
      responses: {
        '200': {
          description: 'Dictionary successfully imported',
          content: {
            'application/octet-stream': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    examples: [
                      '{"word": "people", "root": "person"} {"word": "children", "root": "child"}\n',
                    ],
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request, see error message for details',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.String({
          examples: [
            '{"word": "people", "root": "person"}\n{"word": "children", "root": "child"}\n',
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
