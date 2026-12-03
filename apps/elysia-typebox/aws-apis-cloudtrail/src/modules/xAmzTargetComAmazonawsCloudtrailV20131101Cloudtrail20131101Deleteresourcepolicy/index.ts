import { Elysia } from 'elysia'
import {
  DeleteResourcePolicyRequestSchema,
  DeleteResourcePolicyResponseSchema,
  OperationNotPermittedExceptionSchema,
  ResourceARNNotValidExceptionSchema,
  ResourceArnSchema,
  ResourceNotFoundExceptionSchema,
  ResourcePolicyNotFoundExceptionSchema,
  ResourceTypeNotSupportedExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101DeleteresourcepolicyModel } from './model'

export const xAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101Deleteresourcepolicy =
  new Elysia()
    .model({
      DeleteResourcePolicyRequest: DeleteResourcePolicyRequestSchema,
      DeleteResourcePolicyResponse: DeleteResourcePolicyResponseSchema,
      OperationNotPermittedException: OperationNotPermittedExceptionSchema,
      ResourceARNNotValidException: ResourceARNNotValidExceptionSchema,
      ResourceArn: ResourceArnSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
      ResourcePolicyNotFoundException: ResourcePolicyNotFoundExceptionSchema,
      ResourceTypeNotSupportedException: ResourceTypeNotSupportedExceptionSchema,
      UnsupportedOperationException: UnsupportedOperationExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DeleteResourcePolicy',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101DeleteresourcepolicyModel.DeleteResourcePolicyHeaders,
        body: 'DeleteResourcePolicyRequest',
        response: {
          200: 'DeleteResourcePolicyResponse',
          480: 'ResourceARNNotValidException',
          481: 'ResourceNotFoundException',
          482: 'ResourcePolicyNotFoundException',
          483: 'ResourceTypeNotSupportedException',
          484: 'OperationNotPermittedException',
          485: 'UnsupportedOperationException',
        },
        detail: {
          tags: [],
          description: ' Deletes the resource-based policy attached to the CloudTrail channel. ',
          operationId: 'DeleteResourcePolicy',
        },
      },
    )
