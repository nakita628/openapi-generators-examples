import { Elysia } from 'elysia'
import {
  GetResourcePolicyInputSchema,
  GetResourcePolicyOutputSchema,
  InvalidInputExceptionSchema,
  NonEmptyStringSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodebuild20161006GetresourcepolicyModel } from './model'

export const xAmzTargetCodebuild20161006Getresourcepolicy = new Elysia()
  .model({
    GetResourcePolicyInput: GetResourcePolicyInputSchema,
    GetResourcePolicyOutput: GetResourcePolicyOutputSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=CodeBuild_20161006.GetResourcePolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodebuild20161006GetresourcepolicyModel.GetResourcePolicyHeaders,
    body: 'GetResourcePolicyInput',
    response: {
      200: 'GetResourcePolicyOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidInputException',
    },
    detail: {
      tags: [],
      description: ' Gets a resource policy that is identified by its resource ARN. ',
      operationId: 'GetResourcePolicy',
    },
  })
