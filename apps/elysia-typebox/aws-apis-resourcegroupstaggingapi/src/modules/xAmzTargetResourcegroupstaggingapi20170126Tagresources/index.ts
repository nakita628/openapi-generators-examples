import { Elysia } from 'elysia'
import {
  ErrorCodeSchema,
  ErrorMessageSchema,
  FailedResourcesMapSchema,
  FailureInfoSchema,
  InternalServiceExceptionSchema,
  InvalidParameterExceptionSchema,
  ResourceARNSchema,
  ResourceARNListForTagUntagSchema,
  StatusCodeSchema,
  TagMapSchema,
  TagResourcesInputSchema,
  TagResourcesOutputSchema,
  TagValueSchema,
  ThrottledExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetResourcegroupstaggingapi20170126TagresourcesModel } from './model'

export const xAmzTargetResourcegroupstaggingapi20170126Tagresources = new Elysia()
  .model({
    ErrorCode: ErrorCodeSchema,
    ErrorMessage: ErrorMessageSchema,
    FailedResourcesMap: FailedResourcesMapSchema,
    FailureInfo: FailureInfoSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ResourceARN: ResourceARNSchema,
    ResourceARNListForTagUntag: ResourceARNListForTagUntagSchema,
    StatusCode: StatusCodeSchema,
    TagMap: TagMapSchema,
    TagResourcesInput: TagResourcesInputSchema,
    TagResourcesOutput: TagResourcesOutputSchema,
    TagValue: TagValueSchema,
    ThrottledException: ThrottledExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.TagResources',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: XAmzTargetResourcegroupstaggingapi20170126TagresourcesModel.TagResourcesHeaders,
      body: 'TagResourcesInput',
      response: {
        200: 'TagResourcesOutput',
        480: 'InvalidParameterException',
        481: 'ThrottledException',
        482: 'InternalServiceException',
      },
      detail: {
        tags: [],
        description:
          '<p>Applies one or more tags to the specified resources. Note the following:</p> <ul> <li> <p>Not all resources can have tags. For a list of services with resources that support tagging using this operation, see <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/supported-services.html">Services that support the Resource Groups Tagging API</a>. If the resource doesn\'t yet support this operation, the resource\'s service might support tagging using its own API operations. For more information, refer to the documentation for that service.</p> </li> <li> <p>Each resource can have up to 50 tags. For other limits, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html#tag-conventions">Tag Naming and Usage Conventions</a> in the <i>Amazon Web Services General Reference.</i> </p> </li> <li> <p>You can only tag resources that are located in the specified Amazon Web Services Region for the Amazon Web Services account.</p> </li> <li> <p>To add tags to a resource, you need the necessary permissions for the service that the resource belongs to as well as permissions for adding tags. For more information, see the documentation for each service.</p> </li> </ul> <important> <p>Do not store personally identifiable information (PII) or other confidential or sensitive information in tags. We use tags to provide you with billing and administration services. Tags are not intended to be used for private or sensitive data.</p> </important> <p> <b>Minimum permissions</b> </p> <p>In addition to the <code>tag:TagResources</code> permission required by this operation, you must also have the tagging permission defined by the service that created the resource. For example, to tag an Amazon EC2 instance using the <code>TagResources</code> operation, you must have both of the following permissions:</p> <ul> <li> <p> <code>tag:TagResource</code> </p> </li> <li> <p> <code>ec2:CreateTags</code> </p> </li> </ul>',
        operationId: 'TagResources',
      },
    },
  )
