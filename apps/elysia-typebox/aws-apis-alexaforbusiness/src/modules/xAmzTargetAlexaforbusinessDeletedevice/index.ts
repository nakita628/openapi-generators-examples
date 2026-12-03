import { Elysia } from 'elysia'
import {
  ArnSchema,
  ConcurrentModificationExceptionSchema,
  DeleteDeviceRequestSchema,
  DeleteDeviceResponseSchema,
  InvalidCertificateAuthorityExceptionSchema,
  NotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessDeletedeviceModel } from './model'

export const xAmzTargetAlexaforbusinessDeletedevice = new Elysia()
  .model({
    Arn: ArnSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteDeviceRequest: DeleteDeviceRequestSchema,
    DeleteDeviceResponse: DeleteDeviceResponseSchema,
    InvalidCertificateAuthorityException: InvalidCertificateAuthorityExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.DeleteDevice', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessDeletedeviceModel.DeleteDeviceHeaders,
    body: 'DeleteDeviceRequest',
    response: {
      200: 'DeleteDeviceResponse',
      480: 'NotFoundException',
      481: 'ConcurrentModificationException',
      482: 'InvalidCertificateAuthorityException',
    },
    detail: {
      tags: [],
      description: 'Removes a device from Alexa For Business.',
      operationId: 'DeleteDevice',
    },
  })
