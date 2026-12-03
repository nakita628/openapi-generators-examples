import { Elysia, t } from 'elysia'
import {
  ARNSchema,
  CapabilityConfigurationSchema,
  CapabilityNamespaceSchema,
  CapabilitySyncStatusSchema,
  ConflictingOperationExceptionSchema,
  CoreDeviceThingNameSchema,
  CreateGatewayResponseSchema,
  DescribeGatewayCapabilityConfigurationResponseSchema,
  DescribeGatewayResponseSchema,
  GatewayCapabilitySummariesSchema,
  GatewayCapabilitySummarySchema,
  GatewayPlatformSchema,
  GatewaySummariesSchema,
  GatewaySummarySchema,
  GreengrassSchema,
  GreengrassV2Schema,
  IDSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  ListGatewaysResponseSchema,
  NameSchema,
  NextTokenSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  UpdateGatewayCapabilityConfigurationResponseSchema,
} from '../../components/schemas'
import { _20200301Model } from './model'

export const _20200301 = new Elysia()
  .model({
    ARN: ARNSchema,
    CapabilityConfiguration: CapabilityConfigurationSchema,
    CapabilityNamespace: CapabilityNamespaceSchema,
    CapabilitySyncStatus: CapabilitySyncStatusSchema,
    ConflictingOperationException: ConflictingOperationExceptionSchema,
    CoreDeviceThingName: CoreDeviceThingNameSchema,
    CreateGatewayResponse: CreateGatewayResponseSchema,
    DescribeGatewayCapabilityConfigurationResponse:
      DescribeGatewayCapabilityConfigurationResponseSchema,
    DescribeGatewayResponse: DescribeGatewayResponseSchema,
    GatewayCapabilitySummaries: GatewayCapabilitySummariesSchema,
    GatewayCapabilitySummary: GatewayCapabilitySummarySchema,
    GatewayPlatform: GatewayPlatformSchema,
    GatewaySummaries: GatewaySummariesSchema,
    GatewaySummary: GatewaySummarySchema,
    Greengrass: GreengrassSchema,
    GreengrassV2: GreengrassV2Schema,
    ID: IDSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListGatewaysResponse: ListGatewaysResponseSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    UpdateGatewayCapabilityConfigurationResponse:
      UpdateGatewayCapabilityConfigurationResponseSchema,
  })
  .get('/20200301/gateways', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: _20200301Model.ListGatewaysQuery,
    headers: _20200301Model.ListGatewaysHeaders,
    response: {
      200: 'ListGatewaysResponse',
      480: 'InvalidRequestException',
      481: 'InternalFailureException',
      482: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Retrieves a paginated list of gateways.',
      operationId: 'ListGateways',
    },
  })
  .post('/20200301/gateways', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: _20200301Model.CreateGatewayHeaders,
    body: _20200301Model.CreateGatewayBody,
    response: {
      201: 'CreateGatewayResponse',
      480: 'InvalidRequestException',
      481: 'ResourceAlreadyExistsException',
      482: 'InternalFailureException',
      483: 'ThrottlingException',
      484: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        'Creates a gateway, which is a virtual or edge device that delivers industrial data streams from local servers to IoT SiteWise. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/gateway-connector.html">Ingesting data using a gateway</a> in the <i>IoT SiteWise User Guide</i>.',
      operationId: 'CreateGateway',
    },
  })
  .get('/20200301/gateways/:gatewayId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200301Model.DescribeGatewayParams,
    headers: _20200301Model.DescribeGatewayHeaders,
    response: {
      200: 'DescribeGatewayResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalFailureException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Retrieves information about a gateway.',
      operationId: 'DescribeGateway',
    },
  })
  .put('/20200301/gateways/:gatewayId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: _20200301Model.UpdateGatewayParams,
    headers: _20200301Model.UpdateGatewayHeaders,
    body: _20200301Model.UpdateGatewayBody,
    response: {
      200: t.Void(),
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'ConflictingOperationException',
      483: 'InternalFailureException',
      484: 'ThrottlingException',
    },
    detail: { tags: [], description: "Updates a gateway's name.", operationId: 'UpdateGateway' },
  })
  .delete('/20200301/gateways/:gatewayId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200301Model.DeleteGatewayParams,
    headers: _20200301Model.DeleteGatewayHeaders,
    response: {
      200: t.Void(),
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalFailureException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        "Deletes a gateway from IoT SiteWise. When you delete a gateway, some of the gateway's files remain in your gateway's file system.",
      operationId: 'DeleteGateway',
    },
  })
  .get(
    '/20200301/gateways/:gatewayId/capability/:capabilityNamespace',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: _20200301Model.DescribeGatewayCapabilityConfigurationParams,
      headers: _20200301Model.DescribeGatewayCapabilityConfigurationHeaders,
      response: {
        200: 'DescribeGatewayCapabilityConfigurationResponse',
        480: 'InvalidRequestException',
        481: 'ResourceNotFoundException',
        482: 'InternalFailureException',
        483: 'ThrottlingException',
      },
      detail: {
        tags: [],
        description:
          'Retrieves information about a gateway capability configuration. Each gateway capability defines data sources for a gateway. A capability configuration can contain multiple data source configurations. If you define OPC-UA sources for a gateway in the IoT SiteWise console, all of your OPC-UA sources are stored in one capability configuration. To list all capability configurations for a gateway, use <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_DescribeGateway.html">DescribeGateway</a>.',
        operationId: 'DescribeGatewayCapabilityConfiguration',
      },
    },
  )
  .post('/20200301/gateways/:gatewayId/capability', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: _20200301Model.UpdateGatewayCapabilityConfigurationParams,
    headers: _20200301Model.UpdateGatewayCapabilityConfigurationHeaders,
    body: _20200301Model.UpdateGatewayCapabilityConfigurationBody,
    response: {
      201: 'UpdateGatewayCapabilityConfigurationResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'ConflictingOperationException',
      483: 'InternalFailureException',
      484: 'ThrottlingException',
      485: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        'Updates a gateway capability configuration or defines a new capability configuration. Each gateway capability defines data sources for a gateway. A capability configuration can contain multiple data source configurations. If you define OPC-UA sources for a gateway in the IoT SiteWise console, all of your OPC-UA sources are stored in one capability configuration. To list all capability configurations for a gateway, use <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_DescribeGateway.html">DescribeGateway</a>.',
      operationId: 'UpdateGatewayCapabilityConfiguration',
    },
  })
