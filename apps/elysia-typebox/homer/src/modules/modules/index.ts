import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorResponseSchema,
  FieldErrorSchema,
  MetaSchema,
  ModulesStatusResponseSchema,
  PaginationSchema,
} from '../../components/schemas'
import { ModulesModel } from './model'

export const modules = new Elysia()
  .model({
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    FieldError: FieldErrorSchema,
    Meta: MetaSchema,
    ModulesStatusResponse: ModulesStatusResponseSchema,
    Pagination: PaginationSchema,
  })
  .get('/modules', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'ModulesStatusResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: { tags: ['System'], summary: 'Modules status', operationId: 'modulesStatusGet' },
  })
