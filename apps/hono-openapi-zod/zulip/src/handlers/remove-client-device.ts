import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      device_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'The ID of the device to remove.\n', examples: [2] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
