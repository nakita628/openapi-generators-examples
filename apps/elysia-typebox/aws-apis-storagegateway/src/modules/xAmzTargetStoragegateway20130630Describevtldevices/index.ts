import { Elysia } from 'elysia'
import {
  DescribeVTLDevicesInputSchema,
  DescribeVTLDevicesOutputSchema,
  DeviceiSCSIAttributesSchema,
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  MarkerSchema,
  NetworkInterfaceIdSchema,
  PositiveIntObjectSchema,
  TargetARNSchema,
  VTLDeviceSchema,
  VTLDeviceARNSchema,
  VTLDeviceARNsSchema,
  VTLDeviceProductIdentifierSchema,
  VTLDeviceTypeSchema,
  VTLDeviceVendorSchema,
  VTLDevicesSchema,
  BooleanSchema,
  IntegerSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630DescribevtldevicesModel } from './model'

export const xAmzTargetStoragegateway20130630Describevtldevices = new Elysia()
  .model({
    DescribeVTLDevicesInput: DescribeVTLDevicesInputSchema,
    DescribeVTLDevicesOutput: DescribeVTLDevicesOutputSchema,
    DeviceiSCSIAttributes: DeviceiSCSIAttributesSchema,
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    Marker: MarkerSchema,
    NetworkInterfaceId: NetworkInterfaceIdSchema,
    PositiveIntObject: PositiveIntObjectSchema,
    TargetARN: TargetARNSchema,
    VTLDevice: VTLDeviceSchema,
    VTLDeviceARN: VTLDeviceARNSchema,
    VTLDeviceARNs: VTLDeviceARNsSchema,
    VTLDeviceProductIdentifier: VTLDeviceProductIdentifierSchema,
    VTLDeviceType: VTLDeviceTypeSchema,
    VTLDeviceVendor: VTLDeviceVendorSchema,
    VTLDevices: VTLDevicesSchema,
    Boolean: BooleanSchema,
    Integer: IntegerSchema,
  })
  .post(
    '/#X-Amz-Target=StorageGateway_20130630.DescribeVTLDevices',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetStoragegateway20130630DescribevtldevicesModel.DescribeVTLDevicesQuery,
      headers: XAmzTargetStoragegateway20130630DescribevtldevicesModel.DescribeVTLDevicesHeaders,
      body: 'DescribeVTLDevicesInput',
      response: {
        200: 'DescribeVTLDevicesOutput',
        480: 'InvalidGatewayRequestException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns a description of virtual tape library (VTL) devices for the specified tape gateway. In the response, Storage Gateway returns VTL device information.</p> <p>This operation is only supported in the tape gateway type.</p>',
        operationId: 'DescribeVTLDevices',
      },
    },
  )
