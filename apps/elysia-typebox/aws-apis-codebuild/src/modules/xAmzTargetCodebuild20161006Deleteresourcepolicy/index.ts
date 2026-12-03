import { Elysia } from 'elysia'
import {
  DeleteResourcePolicyInputSchema,
  DeleteResourcePolicyOutputSchema,
  InvalidInputExceptionSchema,
  NonEmptyStringSchema,
} from '../../components/schemas'
import { XAmzTargetCodebuild20161006DeleteresourcepolicyModel } from './model'

export const xAmzTargetCodebuild20161006Deleteresourcepolicy = new Elysia()
  .model({
    DeleteResourcePolicyInput: DeleteResourcePolicyInputSchema,
    DeleteResourcePolicyOutput: DeleteResourcePolicyOutputSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
  })
  .post('/#X-Amz-Target=CodeBuild_20161006.DeleteResourcePolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodebuild20161006DeleteresourcepolicyModel.DeleteResourcePolicyHeaders,
    body: 'DeleteResourcePolicyInput',
    response: { 200: 'DeleteResourcePolicyOutput', 480: 'InvalidInputException' },
    detail: {
      tags: [],
      description: ' Deletes a resource policy that is identified by its resource ARN. ',
      operationId: 'DeleteResourcePolicy',
    },
  })
