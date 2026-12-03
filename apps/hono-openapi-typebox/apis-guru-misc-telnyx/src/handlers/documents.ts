import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateDocServiceDocumentRequestSchema,
  CreateMultiPartDocServiceDocumentRequestSchema,
  DocServiceDocumentSchema,
  DocServiceDocumentResponseResponse,
  DownloadDocServiceDocumentResponseResponse,
  GenericErrorResponseResponse,
  ListDocServiceDocumentsResponseResponse,
  UnprocessableEntityResponse,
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

export const documentsHandler = new Hono()
  .get(
    '/documents',
    describeRoute({
      description: 'List all documents ordered by created_at descending.',
      operationId: 'listDocuments',
      responses: {
        '200': ListDocServiceDocumentsResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'List all documents',
      tags: ['Documents'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
    '/documents',
    describeRoute({
      description:
        'Upload a document.<br /><br />Uploaded files must be linked to a service within 30 minutes or they will be automatically deleted.',
      operationId: 'createDocument',
      responses: {
        '200': DocServiceDocumentResponseResponse,
        '422': UnprocessableEntityResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Upload a document',
      tags: ['Documents'],
    }),
    validator('json', toStandardSchemaV1(CreateDocServiceDocumentRequestSchema)),
    validator('form', toStandardSchemaV1(CreateMultiPartDocServiceDocumentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:id',
    describeRoute({
      description: 'Retrieve a document.',
      operationId: 'retrieveDocument',
      responses: {
        '200': DocServiceDocumentResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a document',
      tags: ['Documents'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/documents/:id',
    describeRoute({
      description:
        "Delete a document.<br /><br />A document can only be deleted if it's not linked to a service. If it is linked to a service, it must be unlinked prior to deleting.",
      operationId: 'deleteDocument',
      responses: {
        '200': DocServiceDocumentResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Delete a document',
      tags: ['Documents'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/documents/:id',
    describeRoute({
      description: 'Update a document.',
      operationId: 'updateDocument',
      responses: {
        '200': DocServiceDocumentResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Update a document',
      tags: ['Documents'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(DocServiceDocumentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:id/download',
    describeRoute({
      description: 'Download a document.',
      operationId: 'downloadDocServiceDocument',
      responses: {
        '200': DownloadDocServiceDocumentResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Download a document',
      tags: ['Documents'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
