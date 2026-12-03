import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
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
              type(JsonSuccessBaseSchema).and(
                type({
                  'result?': 'unknown',
                  'msg?': 'unknown',
                  'ignored_parameters_unsupported?': 'unknown',
                  device_id: type('number.integer').describe(
                    'The ID of the newly registered device.\n',
                  ),
                  '+': 'reject',
                }),
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
