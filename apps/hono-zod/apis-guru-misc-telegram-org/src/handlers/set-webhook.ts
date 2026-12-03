import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { InputFileSchema } from '../components'

export const setWebhookHandler = new Hono().post(
  '/setWebhook',
  sValidator(
    'form',
    z.object({
      allowed_updates: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            "A JSON-serialized list of the update types you want your bot to receive. For example, specify [“message”, “edited\\_channel\\_post”, “callback\\_query”] to only receive updates of these types. See [Update](https://core.telegram.org/bots/api/#update) for a complete list of available update types. Specify an empty list to receive all updates regardless of type (default). If not specified, the previous setting will be used.  \nPlease note that this parameter doesn't affect updates created before the call to the setWebhook, so unwanted updates may be received for a short period of time.",
        })
        .exactOptional(),
      certificate: InputFileSchema.exactOptional(),
      drop_pending_updates: z
        .stringbool()
        .meta({ description: 'Pass *True* to drop all pending updates' })
        .exactOptional(),
      ip_address: z
        .string()
        .meta({
          description:
            'The fixed IP address which will be used to send webhook requests instead of the IP address resolved through DNS',
        })
        .exactOptional(),
      max_connections: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(40)
        .meta({
          description:
            "Maximum allowed number of simultaneous HTTPS connections to the webhook for update delivery, 1-100. Defaults to *40*. Use lower values to limit the load on your bot's server, and higher values to increase your bot's throughput.",
        })
        .exactOptional(),
      url: z
        .string()
        .meta({
          description:
            'HTTPS url to send updates to. Use an empty string to remove webhook integration',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
