import { t, type UnwrapSchema } from 'elysia'
import { ValidatedUserSchema } from '../../components/schemas'

export const UsersModel = {
  listUsersResponse200: t.Object({
    action: t.Literal('listUsers', { description: 'The id of the action' }),
    data: t.Array(ValidatedUserSchema),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
