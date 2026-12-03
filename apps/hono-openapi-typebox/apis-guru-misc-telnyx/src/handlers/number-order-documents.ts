import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateNumberOrderDocumentRequestSchema,
  UpdateNumberOrderDocumentRequestSchema,
  GenericErrorResponseResponse,
  ListNumberOrderDocumentsResponseResponse,
  NumberOrderDocumentResponseResponse,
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

export const numberOrderDocumentsHandler = new Hono()
  .get(
    '/number_order_documents',
    describeRoute({
      description: 'Gets a paginated list of number order documents.',
      operationId: 'listNumberOrderDocuments',
      responses: {
        '200': ListNumberOrderDocumentsResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'List number order documents',
      tags: ['Number Order Documents'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'filter[requirement_id]': Type.Optional(Type.String()),
          'filter[created_at][gt]': Type.Optional(Type.String()),
          'filter[created_at][lt]': Type.Optional(Type.String()),
          'page[number]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[size]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/number_order_documents',
    describeRoute({
      description: 'Upload a phone number order document.',
      operationId: 'createNumberOrderDocument',
      responses: {
        '200': NumberOrderDocumentResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Create a number order document',
      tags: ['Number Order Documents'],
    }),
    validator('json', toStandardSchemaV1(CreateNumberOrderDocumentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/number_order_documents/:number_order_document_id',
    describeRoute({
      description: 'Gets a single number order document.',
      operationId: 'retrieveNumberOrderDocument',
      responses: {
        '200': NumberOrderDocumentResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a number order document',
      tags: ['Number Order Documents'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ number_order_document_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/number_order_documents/:number_order_document_id',
    describeRoute({
      description: 'Updates a number order document.',
      operationId: 'updateNumberOrderDocument',
      responses: {
        '200': NumberOrderDocumentResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Update a number order document',
      tags: ['Number Order Documents'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ number_order_document_id: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(UpdateNumberOrderDocumentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
