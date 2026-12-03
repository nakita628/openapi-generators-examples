import { Elysia } from 'elysia'
import {
  CreateEndpointRequestSchema,
  CreateEndpointResponseSchema,
  EndpointArnSchema,
  EndpointDescriptionSchema,
  EndpointEventBusSchema,
  EndpointEventBusListSchema,
  EndpointNameSchema,
  EndpointStateSchema,
  FailoverConfigSchema,
  HealthCheckSchema,
  IamRoleArnSchema,
  InternalExceptionSchema,
  LimitExceededExceptionSchema,
  NonPartnerEventBusArnSchema,
  PrimarySchema,
  ReplicationConfigSchema,
  ReplicationStateSchema,
  ResourceAlreadyExistsExceptionSchema,
  RouteSchema,
  RoutingConfigSchema,
  SecondarySchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsCreateendpointModel } from './model'

export const xAmzTargetAwseventsCreateendpoint = new Elysia()
  .model({
    CreateEndpointRequest: CreateEndpointRequestSchema,
    CreateEndpointResponse: CreateEndpointResponseSchema,
    EndpointArn: EndpointArnSchema,
    EndpointDescription: EndpointDescriptionSchema,
    EndpointEventBus: EndpointEventBusSchema,
    EndpointEventBusList: EndpointEventBusListSchema,
    EndpointName: EndpointNameSchema,
    EndpointState: EndpointStateSchema,
    FailoverConfig: FailoverConfigSchema,
    HealthCheck: HealthCheckSchema,
    IamRoleArn: IamRoleArnSchema,
    InternalException: InternalExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NonPartnerEventBusArn: NonPartnerEventBusArnSchema,
    Primary: PrimarySchema,
    ReplicationConfig: ReplicationConfigSchema,
    ReplicationState: ReplicationStateSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    Route: RouteSchema,
    RoutingConfig: RoutingConfigSchema,
    Secondary: SecondarySchema,
  })
  .post('/#X-Amz-Target=AWSEvents.CreateEndpoint', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsCreateendpointModel.CreateEndpointHeaders,
    body: 'CreateEndpointRequest',
    response: {
      200: 'CreateEndpointResponse',
      480: 'ResourceAlreadyExistsException',
      481: 'LimitExceededException',
      482: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        'Creates a global endpoint. Global endpoints improve your application\'s availability by making it regional-fault tolerant. To do this, you define a primary and secondary Region with event buses in each Region. You also create a Amazon Route 53 health check that will tell EventBridge to route events to the secondary Region when an "unhealthy" state is encountered and events will be routed back to the primary Region when the health check reports a "healthy" state.',
      operationId: 'CreateEndpoint',
    },
  })
