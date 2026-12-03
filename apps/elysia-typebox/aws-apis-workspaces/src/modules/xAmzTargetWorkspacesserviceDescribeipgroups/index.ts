import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DescribeIpGroupsRequestSchema,
  DescribeIpGroupsResultSchema,
  InvalidParameterValuesExceptionSchema,
  IpGroupDescSchema,
  IpGroupIdSchema,
  IpGroupIdListSchema,
  IpGroupNameSchema,
  IpRuleSchema,
  IpRuleDescSchema,
  IpRuleItemSchema,
  IpRuleListSchema,
  LimitSchema,
  PaginationTokenSchema,
  WorkspacesIpGroupSchema,
  WorkspacesIpGroupsListSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceDescribeipgroupsModel } from './model'

export const xAmzTargetWorkspacesserviceDescribeipgroups = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DescribeIpGroupsRequest: DescribeIpGroupsRequestSchema,
    DescribeIpGroupsResult: DescribeIpGroupsResultSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    IpGroupDesc: IpGroupDescSchema,
    IpGroupId: IpGroupIdSchema,
    IpGroupIdList: IpGroupIdListSchema,
    IpGroupName: IpGroupNameSchema,
    IpRule: IpRuleSchema,
    IpRuleDesc: IpRuleDescSchema,
    IpRuleItem: IpRuleItemSchema,
    IpRuleList: IpRuleListSchema,
    Limit: LimitSchema,
    PaginationToken: PaginationTokenSchema,
    WorkspacesIpGroup: WorkspacesIpGroupSchema,
    WorkspacesIpGroupsList: WorkspacesIpGroupsListSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.DescribeIpGroups', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkspacesserviceDescribeipgroupsModel.DescribeIpGroupsHeaders,
    body: 'DescribeIpGroupsRequest',
    response: {
      200: 'DescribeIpGroupsResult',
      480: 'InvalidParameterValuesException',
      481: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Describes one or more of your IP access control groups.',
      operationId: 'DescribeIpGroups',
    },
  })
