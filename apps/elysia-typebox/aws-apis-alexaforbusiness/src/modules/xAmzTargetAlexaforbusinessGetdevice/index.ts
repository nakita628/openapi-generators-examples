import { Elysia } from 'elysia'
import {
  ArnSchema,
  CertificateTimeSchema,
  ConnectionStatusSchema,
  ConnectionStatusUpdatedTimeSchema,
  DeviceSchema,
  DeviceNameSchema,
  DeviceNetworkProfileInfoSchema,
  DeviceSerialNumberSchema,
  DeviceStatusSchema,
  DeviceStatusDetailSchema,
  DeviceStatusDetailCodeSchema,
  DeviceStatusDetailsSchema,
  DeviceStatusInfoSchema,
  DeviceTypeSchema,
  FeatureSchema,
  GetDeviceRequestSchema,
  GetDeviceResponseSchema,
  MacAddressSchema,
  NotFoundExceptionSchema,
  SoftwareVersionSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessGetdeviceModel } from './model'

export const xAmzTargetAlexaforbusinessGetdevice = new Elysia()
  .model({
    Arn: ArnSchema,
    CertificateTime: CertificateTimeSchema,
    ConnectionStatus: ConnectionStatusSchema,
    ConnectionStatusUpdatedTime: ConnectionStatusUpdatedTimeSchema,
    Device: DeviceSchema,
    DeviceName: DeviceNameSchema,
    DeviceNetworkProfileInfo: DeviceNetworkProfileInfoSchema,
    DeviceSerialNumber: DeviceSerialNumberSchema,
    DeviceStatus: DeviceStatusSchema,
    DeviceStatusDetail: DeviceStatusDetailSchema,
    DeviceStatusDetailCode: DeviceStatusDetailCodeSchema,
    DeviceStatusDetails: DeviceStatusDetailsSchema,
    DeviceStatusInfo: DeviceStatusInfoSchema,
    DeviceType: DeviceTypeSchema,
    Feature: FeatureSchema,
    GetDeviceRequest: GetDeviceRequestSchema,
    GetDeviceResponse: GetDeviceResponseSchema,
    MacAddress: MacAddressSchema,
    NotFoundException: NotFoundExceptionSchema,
    SoftwareVersion: SoftwareVersionSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.GetDevice', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessGetdeviceModel.GetDeviceHeaders,
    body: 'GetDeviceRequest',
    response: { 200: 'GetDeviceResponse', 480: 'NotFoundException' },
    detail: {
      tags: [],
      description: 'Gets the details of a device by device ARN.',
      operationId: 'GetDevice',
    },
  })
