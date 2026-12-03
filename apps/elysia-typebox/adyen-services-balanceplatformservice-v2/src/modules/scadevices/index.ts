import { Elysia, t } from 'elysia'
import {
  AssociationSchema,
  AssociationStatusSchema,
  BeginScaDeviceRegistrationRequestSchema,
  BeginScaDeviceRegistrationResponseSchema,
  DefaultErrorResponseEntitySchema,
  FinishScaDeviceRegistrationRequestSchema,
  FinishScaDeviceRegistrationResponseSchema,
  InvalidFieldSchema,
  ScaDeviceSchema,
  ScaDeviceTypeSchema,
  ScaEntitySchema,
  ScaEntityTypeSchema,
  SubmitScaAssociationRequestSchema,
  SubmitScaAssociationResponseSchema,
} from '../../components/schemas'
import { ScadevicesModel } from './model'

export const scadevices = new Elysia()
  .model({
    Association: AssociationSchema,
    AssociationStatus: AssociationStatusSchema,
    BeginScaDeviceRegistrationRequest: BeginScaDeviceRegistrationRequestSchema,
    BeginScaDeviceRegistrationResponse: BeginScaDeviceRegistrationResponseSchema,
    DefaultErrorResponseEntity: DefaultErrorResponseEntitySchema,
    FinishScaDeviceRegistrationRequest: FinishScaDeviceRegistrationRequestSchema,
    FinishScaDeviceRegistrationResponse: FinishScaDeviceRegistrationResponseSchema,
    InvalidField: InvalidFieldSchema,
    ScaDevice: ScaDeviceSchema,
    ScaDeviceType: ScaDeviceTypeSchema,
    ScaEntity: ScaEntitySchema,
    ScaEntityType: ScaEntityTypeSchema,
    SubmitScaAssociationRequest: SubmitScaAssociationRequestSchema,
    SubmitScaAssociationResponse: SubmitScaAssociationResponseSchema,
  })
  .post('/scaDevices', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BeginScaDeviceRegistrationRequest',
    response: {
      201: 'BeginScaDeviceRegistrationResponse',
      400: 'DefaultErrorResponseEntity',
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
      500: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['SCA device management'],
      summary: 'Begin SCA device registration',
      description:
        'Begins the registration process for a new Strong Customer Authentication (SCA) device.',
      operationId: 'post-scaDevices',
    },
  })
  .delete('/scaDevices/:deviceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScadevicesModel.deleteScaDevicesDeviceIdParams,
    response: {
      204: t.Void(),
      400: 'DefaultErrorResponseEntity',
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
      404: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
      500: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['SCA device management'],
      summary: 'Delete an SCA device',
      description: 'Deletes a Strong Customer Authentication (SCA) device.',
      operationId: 'delete-scaDevices-deviceId',
    },
  })
  .patch('/scaDevices/:deviceId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ScadevicesModel.patchScaDevicesDeviceIdParams,
    body: 'FinishScaDeviceRegistrationRequest',
    response: {
      200: 'FinishScaDeviceRegistrationResponse',
      400: 'DefaultErrorResponseEntity',
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
      404: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
      500: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['SCA device management'],
      summary: 'Finish registration process for a SCA device',
      description:
        'Finishes the registration process for a new Strong Customer Authentication (SCA) device.',
      operationId: 'patch-scaDevices-deviceId',
    },
  })
  .post('/scaDevices/:deviceId/scaAssociations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ScadevicesModel.postScaDevicesDeviceIdScaAssociationsParams,
    body: 'SubmitScaAssociationRequest',
    response: {
      201: 'SubmitScaAssociationResponse',
      400: 'DefaultErrorResponseEntity',
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
      404: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
      500: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['SCA device management'],
      summary: 'Create a new SCA association for a device',
      description:
        'Creates an association between an SCA-enabled device and an entity, such as an account holder. This action does not guarantee the association is immediately ready for use; its status may be `pendingApproval` if the account holder has existing devices. If the entity is configured to allow only a single associated device and single-device replacement is enabled for your account, the new association immediately replaces the existing one: its status is `active` and the previously associated device is no longer associated.',
      operationId: 'post-scaDevices-deviceId-scaAssociations',
    },
  })
