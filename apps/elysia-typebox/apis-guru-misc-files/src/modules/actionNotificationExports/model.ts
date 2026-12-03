import { t, type UnwrapSchema } from 'elysia'

export const ActionNotificationExportsModel = {
  PostActionNotificationExportsBody: t.Form({
    end_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'End date/time of export range.' }),
    ),
    query_folder: t.Optional(
      t.String({
        example: 'MyFolder',
        description: 'Return notifications that were triggered by actions in this folder.',
      }),
    ),
    query_message: t.Optional(
      t.String({
        example: 'Connection Refused',
        description: 'Error message associated with the request, if any.',
      }),
    ),
    query_path: t.Optional(
      t.String({
        example: 'MyFile.txt',
        description: 'Return notifications that were triggered by actions on this specific path.',
      }),
    ),
    query_request_method: t.Optional(
      t.String({ example: 'GET', description: 'The HTTP request method used by the webhook.' }),
    ),
    query_request_url: t.Optional(
      t.String({ example: 'http://example.com/webhook', description: 'The target webhook URL.' }),
    ),
    query_status: t.Optional(
      t.String({
        example: '200',
        description: 'The HTTP status returned from the server in response to the webhook request.',
      }),
    ),
    query_success: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'true if the webhook request succeeded (i.e. returned a 200 or 204 response status). false otherwise.',
      }),
    ),
    start_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'Start date/time of export range.' }),
    ),
    user_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "User ID.  Provide a value of `0` to operate the current session's user.",
      }),
    ),
  }),
  GetActionNotificationExportsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
} as const

export type ActionNotificationExportsModel = {
  [k in keyof typeof ActionNotificationExportsModel]: UnwrapSchema<
    (typeof ActionNotificationExportsModel)[k]
  >
}
