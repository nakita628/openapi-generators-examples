import { Elysia } from 'elysia'
import {
  CacheTTLSecondsSchema,
  DeviceRegistrationSchema,
  GetDeviceRegistrationResultSchema,
  InternalServiceExceptionSchema,
} from '../../components/schemas'
import { GetdeviceregistrationModel } from './model'

export const getdeviceregistration = new Elysia()
  .model({
    CacheTTLSeconds: CacheTTLSecondsSchema,
    DeviceRegistration: DeviceRegistrationSchema,
    GetDeviceRegistrationResult: GetDeviceRegistrationResultSchema,
    InternalServiceException: InternalServiceExceptionSchema,
  })
  .post('/GetDeviceRegistration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GetdeviceregistrationModel.GetDeviceRegistrationHeaders,
    body: GetdeviceregistrationModel.GetDeviceRegistrationBody,
    response: { 200: 'GetDeviceRegistrationResult', 480: 'InternalServiceException' },
    detail: {
      tags: [],
      description: 'Use to check if a device is registered with SageMaker Edge Manager.',
      operationId: 'GetDeviceRegistration',
    },
  })
