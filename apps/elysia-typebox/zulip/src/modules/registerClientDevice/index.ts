import { Elysia } from 'elysia'
import {
  IgnoredParametersUnsupportedSchema,
  JsonResponseBaseSchema,
  JsonSuccessBaseSchema,
} from '../../components/schemas'
import { RegisterClientDeviceModel } from './model'

export const registerClientDevice = new Elysia()
  .model({
    IgnoredParametersUnsupported: IgnoredParametersUnsupportedSchema,
    JsonResponseBase: JsonResponseBaseSchema,
    JsonSuccessBase: JsonSuccessBaseSchema,
  })
  .post('/register_client_device', () => { throw new Error('Not implemented') }, {
    response: { 200: RegisterClientDeviceModel.registerClientDeviceResponse200 },
    detail: {
      tags: ['mobile'],
      summary: 'Register a logged-in device',
      description:
        'Logged-in mobile devices use this endpoint as an initial step to\nregister themselves, before registering for E2EE push notifications.\n\nThis endpoint is currently not useful for clients other than mobile.\n\n**Changes**: New in Zulip 12.0 (feature level 468).\n',
      operationId: 'register-client-device',
    },
  })
