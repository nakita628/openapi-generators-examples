import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import { SimpleSuccessResponse } from '../components'

export const removeClientDeviceHandler = new Hono().post(
  '/remove_client_device',
  describeRoute({
    operationId: 'remove-client-device',
    summary: 'Remove a registered device',
    tags: ['mobile'],
    description:
      'Mobile devices use this endpoint to remove their device record\nregistered using [`POST /register_client_device`](/api/register-client-device)\nwhen the user logs out.\n\nThis endpoint is currently not useful for clients other than mobile.\n\n**Changes**: New in Zulip 12.0 (feature level 470).\n',
    responses: { '200': SimpleSuccessResponse },
  }),
  validator(
    'form',
    type({
      device_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('The ID of the device to remove.\n'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
