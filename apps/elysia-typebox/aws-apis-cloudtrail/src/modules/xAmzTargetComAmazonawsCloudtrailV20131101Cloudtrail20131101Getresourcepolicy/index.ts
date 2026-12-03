import { Elysia } from 'elysia'
import {
  GetResourcePolicyRequestSchema,
  GetResourcePolicyResponseSchema,
  OperationNotPermittedExceptionSchema,
  ResourceARNNotValidExceptionSchema,
  ResourceArnSchema,
  ResourceNotFoundExceptionSchema,
  ResourcePolicySchema,
  ResourcePolicyNotFoundExceptionSchema,
  ResourceTypeNotSupportedExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101GetresourcepolicyModel } from './model'

export const xAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101Getresourcepolicy =
  new Elysia()
    .model({
      GetResourcePolicyRequest: GetResourcePolicyRequestSchema,
      GetResourcePolicyResponse: GetResourcePolicyResponseSchema,
      OperationNotPermittedException: OperationNotPermittedExceptionSchema,
      ResourceARNNotValidException: ResourceARNNotValidExceptionSchema,
      ResourceArn: ResourceArnSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
      ResourcePolicy: ResourcePolicySchema,
      ResourcePolicyNotFoundException: ResourcePolicyNotFoundExceptionSchema,
      ResourceTypeNotSupportedException: ResourceTypeNotSupportedExceptionSchema,
      UnsupportedOperationException: UnsupportedOperationExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetResourcePolicy',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101GetresourcepolicyModel.GetResourcePolicyHeaders,
        body: 'GetResourcePolicyRequest',
        response: {
          200: 'GetResourcePolicyResponse',
          480: 'ResourceARNNotValidException',
          481: 'ResourceNotFoundException',
          482: 'ResourcePolicyNotFoundException',
          483: 'ResourceTypeNotSupportedException',
          484: 'OperationNotPermittedException',
          485: 'UnsupportedOperationException',
        },
        detail: {
          tags: [],
          description:
            ' Retrieves the JSON text of the resource-based policy document attached to the CloudTrail channel. ',
          operationId: 'GetResourcePolicy',
        },
      },
    )
