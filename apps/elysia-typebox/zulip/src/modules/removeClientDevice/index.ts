import { Elysia } from 'elysia'
import {
  IgnoredParametersUnsupportedSchema,
  JsonResponseBaseSchema,
  JsonSuccessSchema,
  JsonSuccessBaseSchema,
} from '../../components/schemas'
import { RemoveClientDeviceModel } from './model'

export const removeClientDevice = new Elysia()
  .model({
    IgnoredParametersUnsupported: IgnoredParametersUnsupportedSchema,
    JsonResponseBase: JsonResponseBaseSchema,
    JsonSuccess: JsonSuccessSchema,
    JsonSuccessBase: JsonSuccessBaseSchema,
  })
  .post('/remove_client_device', ({ body }) => { throw new Error('Not implemented') }, {
    body: RemoveClientDeviceModel.removeClientDeviceBody,
    response: { 200: 'JsonSuccess' },
    detail: {
      tags: ['mobile'],
      summary: 'Remove a registered device',
      description:
        'Mobile devices use this endpoint to remove their device record\nregistered using [`POST /register_client_device`](/api/register-client-device)\nwhen the user logs out.\n\nThis endpoint is currently not useful for clients other than mobile.\n\n**Changes**: New in Zulip 12.0 (feature level 470).\n',
      operationId: 'remove-client-device',
    },
  })
