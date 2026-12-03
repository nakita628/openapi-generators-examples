import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateSearchRequestSchema,
  CreateSearchResponseSchema,
  EngineSchema,
  ListEnginesResponseSchema,
} from '../components'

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

export const enginesHandler = new Hono()
  .get(
    '/engines',
    describeRoute({
      deprecated: true,
      operationId: 'listEngines',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListEnginesResponseSchema)) },
          },
          description: 'OK',
        },
      },
      summary:
        'Lists the currently available (non-finetuned) models, and provides basic information about each one such as the owner and availability.',
      tags: ['OpenAI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/engines/:engine_id',
    describeRoute({
      deprecated: true,
      operationId: 'retrieveEngine',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EngineSchema)) } },
          description: 'OK',
        },
      },
      summary:
        'Retrieves a model instance, providing basic information about it such as the owner and availability.',
      tags: ['OpenAI'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ engine_id: Type.String({ examples: ['davinci'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/engines/:engine_id/search',
    describeRoute({
      deprecated: true,
      operationId: 'createSearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateSearchResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'The search endpoint computes similarity scores between provided query and documents. Documents can be passed directly to the API if there are no more than 200 of them.\n\nTo go beyond the 200 document limit, documents can be processed offline and then used for efficient retrieval at query time. When `file` is set, the search endpoint searches over all the documents in the given file and returns up to the `max_rerank` number of documents. These documents will be returned along with their search scores.\n\nThe similarity score is a positive score that usually ranges from 0 to 300 (but can sometimes go higher), where a score above 200 usually means the document is semantically similar to the query.\n',
      tags: ['OpenAI'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ engine_id: Type.String({ examples: ['davinci'] }) })),
    ),
    validator('json', toStandardSchemaV1(CreateSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
