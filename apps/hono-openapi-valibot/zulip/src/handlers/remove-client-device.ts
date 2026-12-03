import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      device_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('The ID of the device to remove.\n'),
        v.metadata({ examples: [2] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
