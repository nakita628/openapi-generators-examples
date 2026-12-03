import { Elysia } from 'elysia'
import {
  InvalidInputExceptionSchema,
  NonEmptyStringSchema,
  PutResourcePolicyInputSchema,
  PutResourcePolicyOutputSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodebuild20161006PutresourcepolicyModel } from './model'

export const xAmzTargetCodebuild20161006Putresourcepolicy = new Elysia()
  .model({
    InvalidInputException: InvalidInputExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    PutResourcePolicyInput: PutResourcePolicyInputSchema,
    PutResourcePolicyOutput: PutResourcePolicyOutputSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=CodeBuild_20161006.PutResourcePolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodebuild20161006PutresourcepolicyModel.PutResourcePolicyHeaders,
    body: 'PutResourcePolicyInput',
    response: {
      200: 'PutResourcePolicyOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidInputException',
    },
    detail: {
      tags: [],
      description:
        ' Stores a resource policy for the ARN of a <code>Project</code> or <code>ReportGroup</code> object. ',
      operationId: 'PutResourcePolicy',
    },
  })
