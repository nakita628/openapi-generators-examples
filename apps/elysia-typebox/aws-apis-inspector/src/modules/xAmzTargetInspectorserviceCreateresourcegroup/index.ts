import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  CreateResourceGroupRequestSchema,
  CreateResourceGroupResponseSchema,
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceGroupTagSchema,
  ResourceGroupTagsSchema,
  ServiceTemporarilyUnavailableExceptionSchema,
  TagKeySchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetInspectorserviceCreateresourcegroupModel } from './model'

export const xAmzTargetInspectorserviceCreateresourcegroup = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    CreateResourceGroupRequest: CreateResourceGroupRequestSchema,
    CreateResourceGroupResponse: CreateResourceGroupResponseSchema,
    InternalException: InternalExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceGroupTag: ResourceGroupTagSchema,
    ResourceGroupTags: ResourceGroupTagsSchema,
    ServiceTemporarilyUnavailableException: ServiceTemporarilyUnavailableExceptionSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=InspectorService.CreateResourceGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetInspectorserviceCreateresourcegroupModel.CreateResourceGroupHeaders,
    body: 'CreateResourceGroupRequest',
    response: {
      200: 'CreateResourceGroupResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'LimitExceededException',
      483: 'AccessDeniedException',
      484: 'ServiceTemporarilyUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Creates a resource group using the specified set of tags (key and value pairs) that are used to select the EC2 instances to be included in an Amazon Inspector assessment target. The created resource group is then used to create an Amazon Inspector assessment target. For more information, see <a>CreateAssessmentTarget</a>.',
      operationId: 'CreateResourceGroup',
    },
  })
