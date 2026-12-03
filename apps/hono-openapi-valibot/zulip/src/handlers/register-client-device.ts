import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
import { JsonSuccessBaseSchema } from '../components'

export const registerClientDeviceHandler = new Hono().post(
  '/register_client_device',
  describeRoute({
    operationId: 'register-client-device',
    summary: 'Register a logged-in device',
    tags: ['mobile'],
    description:
      'Logged-in mobile devices use this endpoint as an initial step to\nregister themselves, before registering for E2EE push notifications.\n\nThis endpoint is currently not useful for clients other than mobile.\n\n**Changes**: New in Zulip 12.0 (feature level 468).\n',
    responses: {
      '200': {
        description: 'Success.',
        content: {
          'application/json': {
            schema: resolver(
              v.intersect([
                JsonSuccessBaseSchema,
                v.pipe(
                  v.strictObject({
                    result: v.optional(v.any()),
                    msg: v.optional(v.any()),
                    ignored_parameters_unsupported: v.optional(v.any()),
                    device_id: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The ID of the newly registered device.\n'),
                    ),
                  }),
                  v.metadata({ examples: [{ msg: '', device_id: 2, result: 'success' }] }),
                ),
              ]),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
