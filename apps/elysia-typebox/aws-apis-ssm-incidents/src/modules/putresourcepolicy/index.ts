import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  PolicyIdSchema,
  PutResourcePolicyOutputSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { PutresourcepolicyModel } from './model'

export const putresourcepolicy = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    PolicyId: PolicyIdSchema,
    PutResourcePolicyOutput: PutResourcePolicyOutputSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/putResourcePolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PutresourcepolicyModel.PutResourcePolicyHeaders,
    body: PutresourcepolicyModel.PutResourcePolicyBody,
    response: {
      200: 'PutResourcePolicyOutput',
      480: 'ThrottlingException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
      483: 'ValidationException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Adds a resource policy to the specified response plan. The resource policy is used to share the response plan using Resource Access Manager (RAM). For more information about cross-account sharing, see <a href="https://docs.aws.amazon.com/incident-manager/latest/userguide/incident-manager-cross-account-cross-region.html">Cross-Region and cross-account incident management</a>.',
      operationId: 'PutResourcePolicy',
    },
  })
