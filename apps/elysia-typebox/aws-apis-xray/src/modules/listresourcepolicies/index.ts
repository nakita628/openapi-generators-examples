import { Elysia } from 'elysia'
import {
  InvalidRequestExceptionSchema,
  ListResourcePoliciesResultSchema,
  PolicyDocumentSchema,
  PolicyNameSchema,
  PolicyRevisionIdSchema,
  ResourcePolicySchema,
  ResourcePolicyListSchema,
  ResourcePolicyNextTokenSchema,
  ThrottledExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { ListresourcepoliciesModel } from './model'

export const listresourcepolicies = new Elysia()
  .model({
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListResourcePoliciesResult: ListResourcePoliciesResultSchema,
    PolicyDocument: PolicyDocumentSchema,
    PolicyName: PolicyNameSchema,
    PolicyRevisionId: PolicyRevisionIdSchema,
    ResourcePolicy: ResourcePolicySchema,
    ResourcePolicyList: ResourcePolicyListSchema,
    ResourcePolicyNextToken: ResourcePolicyNextTokenSchema,
    ThrottledException: ThrottledExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post('/ListResourcePolicies', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListresourcepoliciesModel.ListResourcePoliciesQuery,
    headers: ListresourcepoliciesModel.ListResourcePoliciesHeaders,
    body: ListresourcepoliciesModel.ListResourcePoliciesBody,
    response: {
      200: 'ListResourcePoliciesResult',
      480: 'InvalidRequestException',
      481: 'ThrottledException',
    },
    detail: {
      tags: [],
      description:
        'Returns the list of resource policies in the target Amazon Web Services account.',
      operationId: 'ListResourcePolicies',
    },
  })
