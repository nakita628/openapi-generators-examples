import { Elysia } from 'elysia'
import {
  Ec2InstanceIdSchema,
  Ec2InstanceRegionSchema,
  GatewayARNSchema,
  GatewayIdSchema,
  GatewayInfoSchema,
  GatewayOperationalStateSchema,
  GatewayTypeSchema,
  GatewaysSchema,
  HostEnvironmentSchema,
  HostEnvironmentIdSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  ListGatewaysInputSchema,
  ListGatewaysOutputSchema,
  MarkerSchema,
  PositiveIntObjectSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630ListgatewaysModel } from './model'

export const xAmzTargetStoragegateway20130630Listgateways = new Elysia()
  .model({
    Ec2InstanceId: Ec2InstanceIdSchema,
    Ec2InstanceRegion: Ec2InstanceRegionSchema,
    GatewayARN: GatewayARNSchema,
    GatewayId: GatewayIdSchema,
    GatewayInfo: GatewayInfoSchema,
    GatewayOperationalState: GatewayOperationalStateSchema,
    GatewayType: GatewayTypeSchema,
    Gateways: GatewaysSchema,
    HostEnvironment: HostEnvironmentSchema,
    HostEnvironmentId: HostEnvironmentIdSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    ListGatewaysInput: ListGatewaysInputSchema,
    ListGatewaysOutput: ListGatewaysOutputSchema,
    Marker: MarkerSchema,
    PositiveIntObject: PositiveIntObjectSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.ListGateways', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetStoragegateway20130630ListgatewaysModel.ListGatewaysQuery,
    headers: XAmzTargetStoragegateway20130630ListgatewaysModel.ListGatewaysHeaders,
    body: 'ListGatewaysInput',
    response: {
      200: 'ListGatewaysOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists gateways owned by an Amazon Web Services account in an Amazon Web Services Region specified in the request. The returned list is ordered by gateway Amazon Resource Name (ARN).</p> <p>By default, the operation returns a maximum of 100 gateways. This operation supports pagination that allows you to optionally reduce the number of gateways returned in a response.</p> <p>If you have more gateways than are returned in a response (that is, the response returns only a truncated list of your gateways), the response contains a marker that you can specify in your next request to fetch the next page of gateways.</p>',
      operationId: 'ListGateways',
    },
  })
