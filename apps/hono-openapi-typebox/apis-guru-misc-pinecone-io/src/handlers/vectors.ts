import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DeleteRequestSchema,
  DeleteResponseSchema,
  FetchRequestSchema,
  FetchResponseSchema,
  UpdateRequestSchema,
  UpdateResponseSchema,
  UpsertRequestSchema,
  UpsertResponseSchema,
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

export const vectorsHandler = new Hono()
  .post(
    '/vectors/delete',
    describeRoute({
      description:
        'The `Delete` operation deletes vectors, by id, from a single namespace. You can delete items by their id, from a single namespace.',
      operationId: 'Delete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeleteResponseSchema)) },
          },
          description: 'A successful response',
        },
      },
      summary: 'Delete',
      tags: ['Vector Operations'],
    }),
    validator('json', toStandardSchemaV1(DeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vectors/fetch',
    describeRoute({
      description:
        'The `Fetch` operation looks up and returns vectors, by ID, from a single namespace. The returned vectors include the vector data and/or metadata.',
      operationId: 'Fetch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FetchResponseSchema)) },
          },
          description: 'A successful response',
        },
      },
      summary: 'Fetch',
      tags: ['Vector Operations'],
    }),
    validator('json', toStandardSchemaV1(FetchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vectors/update',
    describeRoute({
      description:
        'The `Update` operation updates vector in a namespace. If a value is included, it will overwrite the previous value. If a set_metadata is included, the values of the fields specified in it will be added or overwrite the previous value.',
      operationId: 'Update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UpdateResponseSchema)) },
          },
          description: 'A successful response',
        },
      },
      summary: 'Fetch',
      tags: ['Vector Operations'],
    }),
    validator('json', toStandardSchemaV1(UpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vectors/upsert',
    describeRoute({
      description:
        'The Upsert operation writes vectors into a namespace. If a new value is upserted for an existing vector id, it will overwrite the previous value.',
      operationId: 'Upsert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UpsertResponseSchema)) },
          },
          description: 'A successful response',
        },
      },
      summary: 'Upsert',
      tags: ['Vector Operations'],
    }),
    validator('json', toStandardSchemaV1(UpsertRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
