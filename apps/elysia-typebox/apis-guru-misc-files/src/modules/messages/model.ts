import { t, type UnwrapSchema } from 'elysia'
import { MessageEntitySchema } from '../../components/schemas'

export const MessagesModel = {
  GetMessagesQuery: t.Object({
    user_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    project_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GetMessagesResponse200: t.Array(MessageEntitySchema),
  PostMessagesBody: t.Form({
    body: t.String({
      example: 'We should upgrade our Files.com account!',
      description: 'Message body.',
    }),
    project_id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Project to which the message should be attached.',
    }),
    subject: t.String({ example: 'Files.com Account Upgrade', description: 'Message subject.' }),
    user_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "User ID.  Provide a value of `0` to operate the current session's user.",
      }),
    ),
  }),
  GetMessagesIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  DeleteMessagesIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchMessagesIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchMessagesIdBody: t.Form({
    body: t.String({
      example: 'We should upgrade our Files.com account!',
      description: 'Message body.',
    }),
    project_id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Project to which the message should be attached.',
    }),
    subject: t.String({ example: 'Files.com Account Upgrade', description: 'Message subject.' }),
  }),
} as const

export type MessagesModel = {
  [k in keyof typeof MessagesModel]: UnwrapSchema<(typeof MessagesModel)[k]>
}
