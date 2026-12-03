import { Elysia } from 'elysia'
import {
  CreateProtectionRequestSchema,
  CreateProtectionResponseSchema,
  InternalErrorExceptionSchema,
  InvalidOperationExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidResourceExceptionSchema,
  LimitsExceededExceptionSchema,
  OptimisticLockExceptionSchema,
  ProtectionIdSchema,
  ProtectionNameSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceArnSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshield20160616CreateprotectionModel } from './model'

export const xAmzTargetAwsshield20160616Createprotection = new Elysia()
  .model({
    CreateProtectionRequest: CreateProtectionRequestSchema,
    CreateProtectionResponse: CreateProtectionResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidResourceException: InvalidResourceExceptionSchema,
    LimitsExceededException: LimitsExceededExceptionSchema,
    OptimisticLockException: OptimisticLockExceptionSchema,
    ProtectionId: ProtectionIdSchema,
    ProtectionName: ProtectionNameSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceArn: ResourceArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=AWSShield_20160616.CreateProtection', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsshield20160616CreateprotectionModel.CreateProtectionHeaders,
    body: 'CreateProtectionRequest',
    response: {
      200: 'CreateProtectionResponse',
      480: 'InternalErrorException',
      481: 'InvalidResourceException',
      482: 'InvalidOperationException',
      483: 'LimitsExceededException',
      484: 'ResourceAlreadyExistsException',
      485: 'OptimisticLockException',
      486: 'ResourceNotFoundException',
      487: 'InvalidParameterException',
    },
    detail: {
      tags: [],
      description:
        '<p>Enables Shield Advanced for a specific Amazon Web Services resource. The resource can be an Amazon CloudFront distribution, Amazon Route 53 hosted zone, Global Accelerator standard accelerator, Elastic IP Address, Application Load Balancer, or a Classic Load Balancer. You can protect Amazon EC2 instances and Network Load Balancers by association with protected Amazon EC2 Elastic IP addresses.</p> <p>You can add protection to only a single resource with each <code>CreateProtection</code> request. You can add protection to multiple resources at once through the Shield Advanced console at <a href="https://console.aws.amazon.com/wafv2/shieldv2#/">https://console.aws.amazon.com/wafv2/shieldv2#/</a>. For more information see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/getting-started-ddos.html">Getting Started with Shield Advanced</a> and <a href="https://docs.aws.amazon.com/waf/latest/developerguide/configure-new-protection.html">Adding Shield Advanced protection to Amazon Web Services resources</a>.</p>',
      operationId: 'CreateProtection',
    },
  })
