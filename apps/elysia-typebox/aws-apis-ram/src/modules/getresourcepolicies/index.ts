import { Elysia } from 'elysia'
import {
  GetResourcePoliciesResponseSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  MalformedArnExceptionSchema,
  PolicySchema,
  PolicyListSchema,
  ResourceArnNotFoundExceptionSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { GetresourcepoliciesModel } from './model'

export const getresourcepolicies = new Elysia()
  .model({
    GetResourcePoliciesResponse: GetResourcePoliciesResponseSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MalformedArnException: MalformedArnExceptionSchema,
    Policy: PolicySchema,
    PolicyList: PolicyListSchema,
    ResourceArnNotFoundException: ResourceArnNotFoundExceptionSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    String: StringSchema,
  })
  .post('/getresourcepolicies', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: GetresourcepoliciesModel.GetResourcePoliciesQuery,
    headers: GetresourcepoliciesModel.GetResourcePoliciesHeaders,
    body: GetresourcepoliciesModel.GetResourcePoliciesBody,
    response: {
      200: 'GetResourcePoliciesResponse',
      480: 'MalformedArnException',
      481: 'InvalidNextTokenException',
      482: 'InvalidParameterException',
      483: 'ResourceArnNotFoundException',
      484: 'ServerInternalException',
      485: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves the resource policies for the specified resources that you own and have shared.',
      operationId: 'GetResourcePolicies',
    },
  })
