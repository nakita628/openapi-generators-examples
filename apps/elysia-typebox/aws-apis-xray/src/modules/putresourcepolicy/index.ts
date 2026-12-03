import { Elysia } from 'elysia'
import {
  InvalidPolicyRevisionIdExceptionSchema,
  LockoutPreventionExceptionSchema,
  MalformedPolicyDocumentExceptionSchema,
  PolicyCountLimitExceededExceptionSchema,
  PolicyDocumentSchema,
  PolicyNameSchema,
  PolicyRevisionIdSchema,
  PolicySizeLimitExceededExceptionSchema,
  PutResourcePolicyResultSchema,
  ResourcePolicySchema,
  ThrottledExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { PutresourcepolicyModel } from './model'

export const putresourcepolicy = new Elysia()
  .model({
    InvalidPolicyRevisionIdException: InvalidPolicyRevisionIdExceptionSchema,
    LockoutPreventionException: LockoutPreventionExceptionSchema,
    MalformedPolicyDocumentException: MalformedPolicyDocumentExceptionSchema,
    PolicyCountLimitExceededException: PolicyCountLimitExceededExceptionSchema,
    PolicyDocument: PolicyDocumentSchema,
    PolicyName: PolicyNameSchema,
    PolicyRevisionId: PolicyRevisionIdSchema,
    PolicySizeLimitExceededException: PolicySizeLimitExceededExceptionSchema,
    PutResourcePolicyResult: PutResourcePolicyResultSchema,
    ResourcePolicy: ResourcePolicySchema,
    ThrottledException: ThrottledExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post('/PutResourcePolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PutresourcepolicyModel.PutResourcePolicyHeaders,
    body: PutresourcepolicyModel.PutResourcePolicyBody,
    response: {
      200: 'PutResourcePolicyResult',
      480: 'MalformedPolicyDocumentException',
      481: 'LockoutPreventionException',
      482: 'InvalidPolicyRevisionIdException',
      483: 'PolicySizeLimitExceededException',
      484: 'PolicyCountLimitExceededException',
      485: 'ThrottledException',
    },
    detail: {
      tags: [],
      description:
        ' Sets the resource policy to grant one or more Amazon Web Services services and accounts permissions to access X-Ray. Each resource policy will be associated with a specific Amazon Web Services account. Each Amazon Web Services account can have a maximum of 5 resource policies, and each policy name must be unique within that account. The maximum size of each resource policy is 5KB. ',
      operationId: 'PutResourcePolicy',
    },
  })
