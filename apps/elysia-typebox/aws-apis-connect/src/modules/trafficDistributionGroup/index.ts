import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CreateTrafficDistributionGroupResponseSchema,
  DeleteTrafficDistributionGroupResponseSchema,
  DescribeTrafficDistributionGroupResponseSchema,
  Description250Schema,
  InstanceArnSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  Name128Schema,
  ResourceConflictExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourceNotReadyExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  TagMapSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  TrafficDistributionGroupSchema,
  TrafficDistributionGroupArnSchema,
  TrafficDistributionGroupIdSchema,
  TrafficDistributionGroupStatusSchema,
} from '../../components/schemas'
import { TrafficDistributionGroupModel } from './model'

export const trafficDistributionGroup = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CreateTrafficDistributionGroupResponse: CreateTrafficDistributionGroupResponseSchema,
    DeleteTrafficDistributionGroupResponse: DeleteTrafficDistributionGroupResponseSchema,
    DescribeTrafficDistributionGroupResponse: DescribeTrafficDistributionGroupResponseSchema,
    Description250: Description250Schema,
    InstanceArn: InstanceArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    Name128: Name128Schema,
    ResourceConflictException: ResourceConflictExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceNotReadyException: ResourceNotReadyExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    TrafficDistributionGroup: TrafficDistributionGroupSchema,
    TrafficDistributionGroupArn: TrafficDistributionGroupArnSchema,
    TrafficDistributionGroupId: TrafficDistributionGroupIdSchema,
    TrafficDistributionGroupStatus: TrafficDistributionGroupStatusSchema,
  })
  .put('/traffic-distribution-group', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TrafficDistributionGroupModel.CreateTrafficDistributionGroupHeaders,
    body: TrafficDistributionGroupModel.CreateTrafficDistributionGroupBody,
    response: {
      200: 'CreateTrafficDistributionGroupResponse',
      480: 'InvalidRequestException',
      481: 'AccessDeniedException',
      482: 'ServiceQuotaExceededException',
      483: 'ThrottlingException',
      484: 'ResourceNotFoundException',
      485: 'InternalServiceException',
      486: 'ResourceConflictException',
      487: 'ResourceNotReadyException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a traffic distribution group given an Amazon Connect instance that has been replicated. </p> <p>For more information about creating traffic distribution groups, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/setup-traffic-distribution-groups.html">Set up traffic distribution groups</a> in the <i>Amazon Connect Administrator Guide</i>. </p>',
      operationId: 'CreateTrafficDistributionGroup',
    },
  })
  .get('/traffic-distribution-group/:TrafficDistributionGroupId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TrafficDistributionGroupModel.DescribeTrafficDistributionGroupParams,
    headers: TrafficDistributionGroupModel.DescribeTrafficDistributionGroupHeaders,
    response: {
      200: 'DescribeTrafficDistributionGroupResponse',
      480: 'InvalidRequestException',
      481: 'AccessDeniedException',
      482: 'ResourceNotFoundException',
      483: 'InternalServiceException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Gets details and status of a traffic distribution group.',
      operationId: 'DescribeTrafficDistributionGroup',
    },
  })
  .delete('/traffic-distribution-group/:TrafficDistributionGroupId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TrafficDistributionGroupModel.DeleteTrafficDistributionGroupParams,
    headers: TrafficDistributionGroupModel.DeleteTrafficDistributionGroupHeaders,
    response: {
      200: 'DeleteTrafficDistributionGroupResponse',
      480: 'InvalidRequestException',
      481: 'AccessDeniedException',
      482: 'ResourceInUseException',
      483: 'ThrottlingException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a traffic distribution group. This API can be called only in the Region where the traffic distribution group is created.</p> <p>For more information about deleting traffic distribution groups, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/delete-traffic-distribution-groups.html">Delete traffic distribution groups</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
      operationId: 'DeleteTrafficDistributionGroup',
    },
  })
