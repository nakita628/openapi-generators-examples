import { t, type UnwrapSchema } from 'elysia'
import { QueryUsersRequestSchema } from '../../components/schemas'

export const UsersModel = {
  QueryUsersQuery: t.Object({ payload: t.Optional(QueryUsersRequestSchema) }),
  DeleteUserParams: t.Object({
    user_id: t.String({ title: 'User ID', description: 'ID of user to delete' }),
  }),
  DeleteUserQuery: t.Object({
    mark_messages_deleted: t.Optional(
      t.Boolean({ title: 'Mark messages deleted', description: 'Delete user messages' }),
    ),
    hard_delete: t.Optional(
      t.Boolean({
        title: 'Hard delete',
        description: 'Delete all user data (messages, reactions, etc.)',
      }),
    ),
    delete_conversation_channels: t.Optional(
      t.Boolean({
        title: 'Delete conversations',
        description: 'Delete all one-to-one channels of the user',
      }),
    ),
  }),
  DeactivateUserParams: t.Object({ user_id: t.String({ title: 'User ID' }) }),
  SendUserCustomEventParams: t.Object({ user_id: t.String({ writeOnly: true }) }),
  getUsersByUser_idExportParams: t.Object({ user_id: t.String() }),
  ReactivateUserParams: t.Object({ user_id: t.String({ title: 'User ID' }) }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
