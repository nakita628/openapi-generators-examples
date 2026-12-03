import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorModelSchema,
  ReceivedDocumentSchema,
  ReceivedDocumentCreateSchema,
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

export const receivedDocumentsHandler = new Hono()
  .post(
    '/received_documents',
    describeRoute({
      description: 'Create a new received document.',
      operationId: 'create_received_document',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ReceivedDocumentSchema)) },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '422': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ErrorModelSchema))),
            },
          },
          description: 'Unprocessable Entity',
        },
      },
      summary: 'Create a new received document',
      tags: ['ReceivedDocuments'],
    }),
    validator('json', toStandardSchemaV1(ReceivedDocumentCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/received_documents/:guid/:format',
    describeRoute({
      description: 'EXPERIMENTAL: use only for orders. Get a new ReceivedDocument.',
      operationId: 'get_received_document',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ReceivedDocumentSchema)) },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get a new ReceivedDocument',
      tags: ['ReceivedDocuments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ guid: Type.String({ format: 'uuid' }), format: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          syntax: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('original')], { default: 'json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
