import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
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
    validator('json', CreateDocServiceDocumentRequestSchema),
    validator('form', CreateMultiPartDocServiceDocumentRequestSchema),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator('json', DocServiceDocumentSchema),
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
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
