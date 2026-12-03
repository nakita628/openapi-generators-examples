import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { InputFileSchema } from '../components'

export const setWebhookHandler = new Hono().post(
  '/setWebhook',
  tbValidator(
    'form',
    Type.Object({
      allowed_updates: Type.Optional(
        Type.Array(Type.String(), {
          description:
            "A JSON-serialized list of the update types you want your bot to receive. For example, specify [“message”, “edited\\_channel\\_post”, “callback\\_query”] to only receive updates of these types. See [Update](https://core.telegram.org/bots/api/#update) for a complete list of available update types. Specify an empty list to receive all updates regardless of type (default). If not specified, the previous setting will be used.  \nPlease note that this parameter doesn't affect updates created before the call to the setWebhook, so unwanted updates may be received for a short period of time.",
        }),
      ),
      certificate: Type.Optional(InputFileSchema),
      drop_pending_updates: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      ip_address: Type.Optional(
        Type.String({
          description:
            'The fixed IP address which will be used to send webhook requests instead of the IP address resolved through DNS',
        }),
      ),
      max_connections: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '40' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      url: Type.String({
        description:
          'HTTPS url to send updates to. Use an empty string to remove webhook integration',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
