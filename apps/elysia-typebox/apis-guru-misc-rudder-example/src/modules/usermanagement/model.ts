import { t, type UnwrapSchema } from 'elysia'
import { UsersSchema } from '../../components/schemas'

export const UsermanagementModel = {
  addUserResponse200: t.Object({
    action: t.Literal('addUser', { description: 'The id of the action' }),
    data: t.Object({
      addedUser: t.Object({
        password: t.Optional(
          t.String({
            example: 'passwdWillBeStoredHashed',
            description:
              'this password will be hashed for you if the `isPreHashed` is set on false',
          }),
        ),
        role: t.Optional(
          t.Array(t.String({ example: 'user' }), { description: "defined user's permissions" }),
        ),
        username: t.Optional(t.String({ example: 'John Doe' })),
      }),
    }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  getRoleResponse200: t.Object({
    action: t.Literal('getRole', { description: 'The id of the action' }),
    data: t.Array(
      t.Object({
        id: t.UnionEnum(['inventory', 'compliance', 'administrator', 'etc'], {
          description: 'Name of the role',
          default: undefined,
        }),
        rights: t.Array(t.UnionEnum(['node_read', 'userAccount_all'], { default: undefined }), {
          description: "Role's rights",
        }),
      }),
    ),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  updateUserParams: t.Object({ username: t.String({ example: 'JaneDoe' }) }),
  updateUserResponse200: t.Object({
    action: t.Literal('updateUser', { description: 'The id of the action' }),
    data: t.Object({
      updatedUser: t.Object({
        password: t.String({ example: 'Titi', description: 'New password given' }),
        role: t.Array(t.String({ example: 'user' }), { description: "defined user's permissions" }),
        username: t.String({ example: 'Titi', description: 'New Username' }),
      }),
    }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  getUserInfoResponse200: t.Object({
    action: t.Literal('getUserInfo', { description: 'The id of the action' }),
    data: t.Object({
      digest: t.UnionEnum(['BCRYPT', 'SHA512', 'SHA256', 'SHA1', 'MD5'], { default: undefined }),
      users: t.Array(UsersSchema),
    }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  reloadUserConfResponse200: t.Object({
    action: t.Literal('reloadUserConf', { description: 'The id of the action' }),
    data: t.Object({ reload: t.Object({ status: t.String({ example: 'Done' }) }) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  deleteUserParams: t.Object({ username: t.String({ example: 'JaneDoe' }) }),
  deleteUserResponse200: t.Object({
    action: t.Literal('deleteUser', { description: 'The id of the action' }),
    data: t.Object({
      deletedUser: t.Object({
        username: t.String({ example: 'Toto', description: 'Username of the deleted user' }),
      }),
    }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
} as const

export type UsermanagementModel = {
  [k in keyof typeof UsermanagementModel]: UnwrapSchema<(typeof UsermanagementModel)[k]>
}
