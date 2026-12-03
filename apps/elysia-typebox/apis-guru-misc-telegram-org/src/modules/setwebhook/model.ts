import { t, type UnwrapSchema } from 'elysia'

export const SetwebhookModel = {
  postSetWebhookBody: t.Form({
    allowed_updates: t.Optional(
      t.ArrayQuery(t.String(), {
        description:
          "A JSON-serialized list of the update types you want your bot to receive. For example, specify [“message”, “edited\\_channel\\_post”, “callback\\_query”] to only receive updates of these types. See [Update](https://core.telegram.org/bots/api/#update) for a complete list of available update types. Specify an empty list to receive all updates regardless of type (default). If not specified, the previous setting will be used.  \nPlease note that this parameter doesn't affect updates created before the call to the setWebhook, so unwanted updates may be received for a short period of time.",
      }),
    ),
    certificate: t.Optional(t.Unknown()),
    drop_pending_updates: t.Optional(
      t.BooleanString({ description: 'Pass *True* to drop all pending updates' }),
    ),
    ip_address: t.Optional(
      t.String({
        description:
          'The fixed IP address which will be used to send webhook requests instead of the IP address resolved through DNS',
      }),
    ),
    max_connections: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Maximum allowed number of simultaneous HTTPS connections to the webhook for update delivery, 1-100. Defaults to *40*. Use lower values to limit the load on your bot's server, and higher values to increase your bot's throughput.",
        default: 40,
      }),
    ),
    url: t.String({
      description:
        'HTTPS url to send updates to. Use an empty string to remove webhook integration',
    }),
  }),
  postSetWebhookResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Boolean({ default: true }),
  }),
} as const

export type SetwebhookModel = {
  [k in keyof typeof SetwebhookModel]: UnwrapSchema<(typeof SetwebhookModel)[k]>
}
