import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiResponseSchema,
  StopwordsSetUpsertSchemaSchema,
  StopwordsSetSchemaSchema,
  StopwordsSetRetrieveSchemaSchema,
  StopwordsSetsRetrieveAllSchemaSchema,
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

export const stopwordsHandler = new Hono()
  .get(
    '/stopwords',
    describeRoute({
      tags: ['stopwords'],
      summary: 'Retrieves all stopwords sets.',
      description: 'Retrieve the details of all stopwords sets',
      operationId: 'retrieveStopwordsSets',
      responses: {
        '200': {
          description: 'Stopwords sets fetched.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StopwordsSetsRetrieveAllSchemaSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stopwords/:setId',
    describeRoute({
      tags: ['stopwords'],
      summary: 'Retrieves a stopwords set.',
      description: "Retrieve the details of a stopwords set, given it's name.",
      operationId: 'retrieveStopwordsSet',
      responses: {
        '200': {
          description: 'Stopwords set fetched.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StopwordsSetRetrieveSchemaSchema)),
            },
          },
        },
        '404': {
          description: 'Stopwords set not found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ setId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stopwords/:setId',
    describeRoute({
      tags: ['stopwords'],
      summary: 'Upserts a stopwords set.',
      description:
        'When an analytics rule is created, we give it a name and describe the type, the source collections and the destination collection.',
      operationId: 'upsertStopwordsSet',
      responses: {
        '200': {
          description: 'Stopwords set successfully upserted.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StopwordsSetSchemaSchema)) },
          },
        },
        '400': {
          description: 'Bad request, see error message for details.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ setId: Type.String() }))),
    validator('json', toStandardSchemaV1(StopwordsSetUpsertSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stopwords/:setId',
    describeRoute({
      tags: ['stopwords'],
      summary: 'Delete a stopwords set.',
      description: "Permanently deletes a stopwords set, given it's name.",
      operationId: 'deleteStopwordsSet',
      responses: {
        '200': {
          description: 'Stopwords set rule deleted.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ id: Type.String() }, { examples: ['{"id": "countries"}\n'] }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Stopwords set not found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ setId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
