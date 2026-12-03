import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { InputFileSchema } from '../components'

export const setWebhookHandler = new Hono().post(
  '/setWebhook',
  sValidator(
    'form',
    v.object({
      allowed_updates: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.description(
            "A JSON-serialized list of the update types you want your bot to receive. For example, specify [“message”, “edited\\_channel\\_post”, “callback\\_query”] to only receive updates of these types. See [Update](https://core.telegram.org/bots/api/#update) for a complete list of available update types. Specify an empty list to receive all updates regardless of type (default). If not specified, the previous setting will be used.  \nPlease note that this parameter doesn't affect updates created before the call to the setWebhook, so unwanted updates may be received for a short period of time.",
          ),
        ),
      ),
      certificate: v.optional(InputFileSchema),
      drop_pending_updates: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Pass *True* to drop all pending updates'),
        ),
      ),
      ip_address: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The fixed IP address which will be used to send webhook requests instead of the IP address resolved through DNS',
          ),
        ),
      ),
      max_connections: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '40',
        ),
        v.description(
          "Maximum allowed number of simultaneous HTTPS connections to the webhook for update delivery, 1-100. Defaults to *40*. Use lower values to limit the load on your bot's server, and higher values to increase your bot's throughput.",
        ),
        v.metadata({ default: 40 }),
      ),
      url: v.pipe(
        v.string(),
        v.description(
          'HTTPS url to send updates to. Use an empty string to remove webhook integration',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
