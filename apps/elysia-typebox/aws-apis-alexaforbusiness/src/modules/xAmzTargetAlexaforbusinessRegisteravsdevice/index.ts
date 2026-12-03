import { Elysia } from 'elysia'
import {
  AmazonIdSchema,
  ArnSchema,
  ClientIdSchema,
  ConcurrentModificationExceptionSchema,
  DeviceSerialNumberForAVSSchema,
  InvalidDeviceExceptionSchema,
  LimitExceededExceptionSchema,
  NotFoundExceptionSchema,
  ProductIdSchema,
  RegisterAVSDeviceRequestSchema,
  RegisterAVSDeviceResponseSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  UserCodeSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessRegisteravsdeviceModel } from './model'

export const xAmzTargetAlexaforbusinessRegisteravsdevice = new Elysia()
  .model({
    AmazonId: AmazonIdSchema,
    Arn: ArnSchema,
    ClientId: ClientIdSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeviceSerialNumberForAVS: DeviceSerialNumberForAVSSchema,
    InvalidDeviceException: InvalidDeviceExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    ProductId: ProductIdSchema,
    RegisterAVSDeviceRequest: RegisterAVSDeviceRequestSchema,
    RegisterAVSDeviceResponse: RegisterAVSDeviceResponseSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    UserCode: UserCodeSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.RegisterAVSDevice', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessRegisteravsdeviceModel.RegisterAVSDeviceHeaders,
    body: 'RegisterAVSDeviceRequest',
    response: {
      200: 'RegisterAVSDeviceResponse',
      480: 'LimitExceededException',
      481: 'ConcurrentModificationException',
      482: 'NotFoundException',
      483: 'InvalidDeviceException',
    },
    detail: {
      tags: [],
      description:
        'Registers an Alexa-enabled device built by an Original Equipment Manufacturer (OEM) using Alexa Voice Service (AVS).',
      operationId: 'RegisterAVSDevice',
    },
  })
