import { Elysia } from 'elysia'
import {
  GenericResponseSchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { GetsubuserkeysModel } from './model'

export const getsubuserkeys = new Elysia()
  .model({
    GenericResponse: GenericResponseSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/getSubUserKeys', ({ query }) => { throw new Error('Not implemented') }, {
    query: GetsubuserkeysModel.getSubUserKeys_getSubUserKeys_getQuery,
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Authentication'],
      summary: 'Get all Sub User Keys associated with your account.',
      description: 'Get a list of your issued SubUser API Keys. Includes active and revoked keys.',
      operationId: 'getSubUserKeys_getSubUserKeys_get',
    },
  })
