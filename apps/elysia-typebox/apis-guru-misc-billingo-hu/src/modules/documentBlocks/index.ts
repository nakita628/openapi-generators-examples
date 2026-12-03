import { Elysia } from 'elysia'
import {
  ClientErrorSchema,
  ClientErrorResponseSchema,
  DocumentBlockSchema,
  DocumentBlockListSchema,
  ServerErrorSchema,
  ServerErrorResponseSchema,
  ValidationErrorSchema,
  ValidationErrorResponseSchema,
} from '../../components/schemas'
import { DocumentBlocksModel } from './model'

export const documentBlocks = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    ClientErrorResponse: ClientErrorResponseSchema,
    DocumentBlock: DocumentBlockSchema,
    DocumentBlockList: DocumentBlockListSchema,
    ServerError: ServerErrorSchema,
    ServerErrorResponse: ServerErrorResponseSchema,
    ValidationError: ValidationErrorSchema,
    ValidationErrorResponse: ValidationErrorResponseSchema,
  })
  .get('/document-blocks', ({ query }) => { throw new Error('Not implemented') }, {
    query: DocumentBlocksModel.ListDocumentBlockQuery,
    response: {
      200: 'DocumentBlockList',
      400: 'ClientErrorResponse',
      401: 'ClientErrorResponse',
      422: 'ValidationErrorResponse',
      500: 'ServerErrorResponse',
    },
    detail: {
      tags: ['DocumentBlock'],
      summary: 'List all document blocks',
      description:
        'Returns a list of your document blocks. The document blocks are returned sorted by creation date, with the most recent document blocks appearing first.',
      operationId: 'ListDocumentBlock',
    },
  })
