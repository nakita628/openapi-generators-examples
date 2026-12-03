import { t, type UnwrapSchema } from 'elysia'
import { ValidatedUserSchema } from '../../components/schemas'

export const ValidatedusersModel = {
  saveWorkflowUserBody: t.Object({
    validatedUsers: t.Array(t.String({ example: 'John Do' }), {
      description: 'list of user to put in validated list',
    }),
  }),
  saveWorkflowUserResponse200: t.Object({
    action: t.Literal('addUser', { description: 'The id of the action' }),
    data: ValidatedUserSchema,
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  removeValidatedUserParams: t.Object({ username: t.String({ example: 'JaneDoe' }) }),
  removeValidatedUserResponse200: t.Object({
    action: t.Literal('listUsers', { description: 'The id of the action' }),
    data: t.String({ example: 'John Do', description: 'the user removed from validated list' }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
} as const

export type ValidatedusersModel = {
  [k in keyof typeof ValidatedusersModel]: UnwrapSchema<(typeof ValidatedusersModel)[k]>
}
