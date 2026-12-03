import { Elysia } from 'elysia'
import {
  GenericResponseSchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { RevokesubuserkeyModel } from './model'

export const revokesubuserkey = new Elysia()
  .model({
    GenericResponse: GenericResponseSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .put('/revokeSubUserKey', ({ query }) => { throw new Error('Not implemented') }, {
    query: RevokesubuserkeyModel.revokeSubUserKey_revokeSubUserKey_putQuery,
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Authentication'],
      summary: 'Revoke a Sub User Key associated with your account.',
      description: 'Revoke a SubUser API Key with the given UUID. This action can not be undone.',
      operationId: 'revokeSubUserKey_revokeSubUserKey_put',
    },
  })
