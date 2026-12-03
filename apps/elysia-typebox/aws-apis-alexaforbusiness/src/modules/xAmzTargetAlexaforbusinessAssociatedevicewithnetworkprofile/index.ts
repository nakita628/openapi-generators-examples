import { Elysia } from 'elysia'
import {
  ArnSchema,
  AssociateDeviceWithNetworkProfileRequestSchema,
  AssociateDeviceWithNetworkProfileResponseSchema,
  ConcurrentModificationExceptionSchema,
  DeviceNotRegisteredExceptionSchema,
  NotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessAssociatedevicewithnetworkprofileModel } from './model'

export const xAmzTargetAlexaforbusinessAssociatedevicewithnetworkprofile = new Elysia()
  .model({
    Arn: ArnSchema,
    AssociateDeviceWithNetworkProfileRequest: AssociateDeviceWithNetworkProfileRequestSchema,
    AssociateDeviceWithNetworkProfileResponse: AssociateDeviceWithNetworkProfileResponseSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeviceNotRegisteredException: DeviceNotRegisteredExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithNetworkProfile',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAlexaforbusinessAssociatedevicewithnetworkprofileModel.AssociateDeviceWithNetworkProfileHeaders,
      body: 'AssociateDeviceWithNetworkProfileRequest',
      response: {
        200: 'AssociateDeviceWithNetworkProfileResponse',
        480: 'NotFoundException',
        481: 'ConcurrentModificationException',
        482: 'DeviceNotRegisteredException',
      },
      detail: {
        tags: [],
        description: 'Associates a device with the specified network profile.',
        operationId: 'AssociateDeviceWithNetworkProfile',
      },
    },
  )
