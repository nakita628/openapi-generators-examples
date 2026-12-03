import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CreateIpGroupRequestSchema,
  CreateIpGroupResultSchema,
  InvalidParameterValuesExceptionSchema,
  IpGroupDescSchema,
  IpGroupIdSchema,
  IpGroupNameSchema,
  IpRuleSchema,
  IpRuleDescSchema,
  IpRuleItemSchema,
  IpRuleListSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceCreationFailedExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceCreateipgroupModel } from './model'

export const xAmzTargetWorkspacesserviceCreateipgroup = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CreateIpGroupRequest: CreateIpGroupRequestSchema,
    CreateIpGroupResult: CreateIpGroupResultSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    IpGroupDesc: IpGroupDescSchema,
    IpGroupId: IpGroupIdSchema,
    IpGroupName: IpGroupNameSchema,
    IpRule: IpRuleSchema,
    IpRuleDesc: IpRuleDescSchema,
    IpRuleItem: IpRuleItemSchema,
    IpRuleList: IpRuleListSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceCreationFailedException: ResourceCreationFailedExceptionSchema,
    ResourceLimitExceededException: ResourceLimitExceededExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.CreateIpGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkspacesserviceCreateipgroupModel.CreateIpGroupHeaders,
    body: 'CreateIpGroupRequest',
    response: {
      200: 'CreateIpGroupResult',
      480: 'InvalidParameterValuesException',
      481: 'ResourceLimitExceededException',
      482: 'ResourceAlreadyExistsException',
      483: 'ResourceCreationFailedException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        "<p>Creates an IP access control group.</p> <p>An IP access control group provides you with the ability to control the IP addresses from which users are allowed to access their WorkSpaces. To specify the CIDR address ranges, add rules to your IP access control group and then associate the group with your directory. You can add rules when you create the group or at any time using <a>AuthorizeIpRules</a>.</p> <p>There is a default IP access control group associated with your directory. If you don't associate an IP access control group with your directory, the default group is used. The default group includes a default rule that allows users to access their WorkSpaces from anywhere. You cannot modify the default IP access control group for your directory.</p>",
      operationId: 'CreateIpGroup',
    },
  })
