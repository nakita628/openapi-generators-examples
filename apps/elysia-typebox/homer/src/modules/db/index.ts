import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorResponseSchema,
  FieldErrorSchema,
  MetaSchema,
  NodeSchema,
  NodeListResponseSchema,
  PaginationSchema,
} from '../../components/schemas'
import { DbModel } from './model'

export const db = new Elysia()
  .model({
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    FieldError: FieldErrorSchema,
    Meta: MetaSchema,
    Node: NodeSchema,
    NodeListResponse: NodeListResponseSchema,
    Pagination: PaginationSchema,
  })
  .get('/db/nodes', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'NodeListResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: { tags: ['System'], summary: 'DB nodes', operationId: 'dbNodesList' },
  })
