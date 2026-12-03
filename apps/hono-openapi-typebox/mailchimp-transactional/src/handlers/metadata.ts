import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  MetadataAddRequestSchema,
  MetadataDeleteRequestSchema,
  MetadataListRequestSchema,
  MetadataListResponseSchema,
  MetadataResponseDataSchema,
  MetadataUpdateRequestSchema,
  UnauthorizedResponse,
  MetadataNotFoundResponse,
  ServerErrorResponse,
  ValidationErrorResponse,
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

export const metadataHandler = new Hono()
  .post(
    '/metadata/list',
    describeRoute({
      tags: ['Metadata'],
      summary: 'List custom metadata fields',
      description: 'Get the list of custom metadata fields indexed for the account',
      operationId: 'metadata/list',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MetadataListResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(MetadataListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata/add',
    describeRoute({
      tags: ['Metadata'],
      summary: 'Add custom metadata field',
      description: 'Add a new custom metadata field to be indexed for the account',
      operationId: 'metadata/add',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MetadataResponseDataSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '422': ValidationErrorResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(MetadataAddRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata/update',
    describeRoute({
      tags: ['Metadata'],
      summary: 'Update custom metadata field',
      description: 'Update an existing custom metadata field',
      operationId: 'metadata/update',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MetadataResponseDataSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': MetadataNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(MetadataUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata/delete',
    describeRoute({
      tags: ['Metadata'],
      summary: 'Delete custom metadata field',
      description:
        'Delete an existing custom metadata field. Deletion is not instantaneous, and /metadata/list will continue to return the field until the asynchronous deletion process is complete.',
      operationId: 'metadata/delete',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MetadataResponseDataSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': MetadataNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(MetadataDeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
