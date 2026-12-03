import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorResponseSchema,
  FieldErrorSchema,
  ImportResponseSchema,
  MetaSchema,
  PaginationSchema,
} from '../../components/schemas'
import { ImportsModel } from './model'

export const imports = new Elysia()
  .model({
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    FieldError: FieldErrorSchema,
    ImportResponse: ImportResponseSchema,
    Meta: MetaSchema,
    Pagination: PaginationSchema,
  })
  .post('/imports/pcap', ({ body }) => { throw new Error('Not implemented') }, {
    body: ImportsModel.importsPcapCreateBody,
    response: {
      201: 'ImportResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: { tags: ['Imports'], summary: 'Import PCAP', operationId: 'importsPcapCreate' },
  })
