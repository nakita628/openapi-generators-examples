import { Elysia } from 'elysia'
import {
  OperationNotPermittedExceptionSchema,
  PutResourcePolicyRequestSchema,
  PutResourcePolicyResponseSchema,
  ResourceARNNotValidExceptionSchema,
  ResourceArnSchema,
  ResourceNotFoundExceptionSchema,
  ResourcePolicySchema,
  ResourcePolicyNotValidExceptionSchema,
  ResourceTypeNotSupportedExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101PutresourcepolicyModel } from './model'

export const xAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101Putresourcepolicy =
  new Elysia()
    .model({
      OperationNotPermittedException: OperationNotPermittedExceptionSchema,
      PutResourcePolicyRequest: PutResourcePolicyRequestSchema,
      PutResourcePolicyResponse: PutResourcePolicyResponseSchema,
      ResourceARNNotValidException: ResourceARNNotValidExceptionSchema,
      ResourceArn: ResourceArnSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
      ResourcePolicy: ResourcePolicySchema,
      ResourcePolicyNotValidException: ResourcePolicyNotValidExceptionSchema,
      ResourceTypeNotSupportedException: ResourceTypeNotSupportedExceptionSchema,
      UnsupportedOperationException: UnsupportedOperationExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.PutResourcePolicy',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101PutresourcepolicyModel.PutResourcePolicyHeaders,
        body: 'PutResourcePolicyRequest',
        response: {
          200: 'PutResourcePolicyResponse',
          480: 'ResourceARNNotValidException',
          481: 'ResourcePolicyNotValidException',
          482: 'ResourceNotFoundException',
          483: 'ResourceTypeNotSupportedException',
          484: 'OperationNotPermittedException',
          485: 'UnsupportedOperationException',
        },
        detail: {
          tags: [],
          description:
            ' Attaches a resource-based permission policy to a CloudTrail channel that is used for an integration with an event source outside of Amazon Web Services. For more information about resource-based policies, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/security_iam_resource-based-policy-examples.html">CloudTrail resource-based policy examples</a> in the <i>CloudTrail User Guide</i>. ',
          operationId: 'PutResourcePolicy',
        },
      },
    )
