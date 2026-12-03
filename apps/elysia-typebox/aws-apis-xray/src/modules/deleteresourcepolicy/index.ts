import { Elysia } from 'elysia'
import {
  DeleteResourcePolicyResultSchema,
  InvalidPolicyRevisionIdExceptionSchema,
  InvalidRequestExceptionSchema,
  ThrottledExceptionSchema,
} from '../../components/schemas'
import { DeleteresourcepolicyModel } from './model'

export const deleteresourcepolicy = new Elysia()
  .model({
    DeleteResourcePolicyResult: DeleteResourcePolicyResultSchema,
    InvalidPolicyRevisionIdException: InvalidPolicyRevisionIdExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ThrottledException: ThrottledExceptionSchema,
  })
  .post('/DeleteResourcePolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeleteresourcepolicyModel.DeleteResourcePolicyHeaders,
    body: DeleteresourcepolicyModel.DeleteResourcePolicyBody,
    response: {
      200: 'DeleteResourcePolicyResult',
      480: 'InvalidRequestException',
      481: 'InvalidPolicyRevisionIdException',
      482: 'ThrottledException',
    },
    detail: {
      tags: [],
      description: 'Deletes a resource policy from the target Amazon Web Services account.',
      operationId: 'DeleteResourcePolicy',
    },
  })
