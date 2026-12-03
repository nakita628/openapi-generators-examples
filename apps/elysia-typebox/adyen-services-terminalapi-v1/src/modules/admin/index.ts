import { Elysia } from 'elysia'
import {
  AdminRequestSchema,
  AdminResponseSchema,
  ErrorConditionSchema,
  ResponseSchema,
  ResultSchema,
} from '../../components/schemas'
import { AdminModel } from './model'

export const admin = new Elysia()
  .model({
    AdminRequest: AdminRequestSchema,
    AdminResponse: AdminResponseSchema,
    ErrorCondition: ErrorConditionSchema,
    Response: ResponseSchema,
    Result: ResultSchema,
  })
  .post('/admin', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminRequest',
    response: { 200: 'AdminResponse' },
    detail: {
      tags: [],
      summary: 'Admin Request',
      description: 'Empty.\nContent of the Custom Admin Request message.',
      operationId: 'postAdmin',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
