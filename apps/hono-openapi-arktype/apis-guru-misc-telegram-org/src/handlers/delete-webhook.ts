import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema } from '../components'

export const deleteWebhookHandler = new Hono().post(
  '/deleteWebhook',
  describeRoute({
    description:
      'Use this method to remove webhook integration if you decide to switch back to [getUpdates](https://core.telegram.org/bots/api/#getupdates). Returns *True* on success.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#deletewebhook' },
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(type({ ok: 'boolean', result: 'boolean' })) },
        },
        description: '',
      },
      default: {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: '',
      },
    },
  }),
  validator(
    'json',
    type({
      'drop_pending_updates?': type('boolean').describe('Pass *True* to drop all pending updates'),
    }),
  ),
  validator(
    'form',
    type({
      'drop_pending_updates?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Pass *True* to drop all pending updates'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
