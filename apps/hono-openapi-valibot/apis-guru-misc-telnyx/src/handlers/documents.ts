import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
