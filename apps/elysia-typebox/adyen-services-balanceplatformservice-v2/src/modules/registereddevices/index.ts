import { Elysia, t } from 'elysia'
import {
  AssociationDelegatedAuthenticationDataSchema,
  AssociationFinaliseRequestSchema,
  AssociationFinaliseResponseSchema,
  AssociationInitiateRequestSchema,
  AssociationInitiateResponseSchema,
  DelegatedAuthenticationDataSchema,
  DeviceSchema,
  HrefSchema,
  InvalidFieldSchema,
  JSONObjectSchema,
  LinkSchema,
  RegisterSCAFinalResponseSchema,
  RegisterSCARequestSchema,
  RegisterSCAResponseSchema,
  RestServiceErrorSchema,
  SearchRegisteredDevicesResponseSchema,
} from '../../components/schemas'
import { RegistereddevicesModel } from './model'

export const registereddevices = new Elysia()
  .model({
    AssociationDelegatedAuthenticationData: AssociationDelegatedAuthenticationDataSchema,
    AssociationFinaliseRequest: AssociationFinaliseRequestSchema,
    AssociationFinaliseResponse: AssociationFinaliseResponseSchema,
    AssociationInitiateRequest: AssociationInitiateRequestSchema,
    AssociationInitiateResponse: AssociationInitiateResponseSchema,
    DelegatedAuthenticationData: DelegatedAuthenticationDataSchema,
    Device: DeviceSchema,
    Href: HrefSchema,
    InvalidField: InvalidFieldSchema,
    JSONObject: JSONObjectSchema,
    Link: LinkSchema,
    RegisterSCAFinalResponse: RegisterSCAFinalResponseSchema,
    RegisterSCARequest: RegisterSCARequestSchema,
    RegisterSCAResponse: RegisterSCAResponseSchema,
    RestServiceError: RestServiceErrorSchema,
    SearchRegisteredDevicesResponse: SearchRegisteredDevicesResponseSchema,
  })
  .get('/registeredDevices', ({ query }) => { throw new Error('Not implemented') }, {
    query: RegistereddevicesModel.getRegisteredDevicesQuery,
    response: {
      200: 'SearchRegisteredDevicesResponse',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Manage SCA devices'],
      summary: 'Get a list of registered SCA devices',
      description:
        'Get a paginated list of the SCA devices you have currently registered for a specific payment instrument.',
      operationId: 'get-registeredDevices',
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post('/registeredDevices', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RegisterSCARequest',
    response: {
      200: 'RegisterSCAResponse',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Manage SCA devices'],
      summary: 'Initiate the registration of an SCA device',
      description:
        "Initiates the registration of a user's device for Strong Customer Authentication (SCA). You can register SCA devices for [business accounts](https://docs.adyen.com/platforms/business-accounts/sca/register-devices) or [Adyen-issued cards](https://docs.adyen.com/issuing/3d-secure/oob-auth-sdk/register-devices).\n\nFor a successful request, the device must be eligible for SCA.",
      operationId: 'post-registeredDevices',
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post('/registeredDevices/:deviceId/associations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RegistereddevicesModel.postRegisteredDevicesDeviceIdAssociationsParams,
    body: 'AssociationInitiateRequest',
    response: {
      200: 'AssociationInitiateResponse',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Manage SCA devices'],
      summary: 'Initiate an association between an SCA device and a resource',
      description:
        "Initiates an association between a user's registered SCA device and an Adyen resource. For example, you can associate an SCA device with additional [business accounts](https://docs.adyen.com/platforms/business-accounts/sca/register-devices) or [Adyen-issued cards](https://docs.adyen.com/issuing/3d-secure/oob-auth-sdk/register-devices).",
      operationId: 'post-registeredDevices-deviceId-associations',
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .patch('/registeredDevices/:deviceId/associations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RegistereddevicesModel.patchRegisteredDevicesDeviceIdAssociationsParams,
    body: 'AssociationFinaliseRequest',
    response: {
      200: 'AssociationFinaliseResponse',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Manage SCA devices'],
      summary: 'Complete an association between an SCA device and a resource',
      description:
        "Completes an association between a user's registered SCA device and an Adyen resource. For example, you can associate an SCA device with additional [business accounts](https://docs.adyen.com/platforms/business-accounts/sca/register-devices) or [Adyen-issued cards](https://docs.adyen.com/issuing/3d-secure/oob-auth-sdk/register-devices).\n\nTo complete the association, this endpoint validates the authentication data of the registered device.",
      operationId: 'patch-registeredDevices-deviceId-associations',
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .delete('/registeredDevices/:deviceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RegistereddevicesModel.deleteRegisteredDevicesIdParams,
    query: RegistereddevicesModel.deleteRegisteredDevicesIdQuery,
    response: {
      204: t.Void(),
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Manage SCA devices'],
      summary: 'Delete a registration of an SCA device',
      description:
        'Deletes an SCA device from the list of registered devices of a specific payment instrument.',
      operationId: 'delete-registeredDevices-id',
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .patch('/registeredDevices/:deviceId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RegistereddevicesModel.patchRegisteredDevicesIdParams,
    body: 'RegisterSCARequest',
    response: {
      200: 'RegisterSCAFinalResponse',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Manage SCA devices'],
      summary: 'Complete the registration of an SCA device',
      description:
        'Completes the registration of an SCA device by validating the authentication data of the device. You can register SCA devices for [business accounts](https://docs.adyen.com/platforms/business-accounts/sca) or [Adyen-issued cards](https://docs.adyen.com/issuing/3d-secure/oob-auth-sdk).\n\n',
      operationId: 'patch-registeredDevices-id',
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
