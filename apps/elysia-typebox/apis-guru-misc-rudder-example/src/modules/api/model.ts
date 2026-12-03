import { t, type UnwrapSchema } from 'elysia'
import { ChangeRequestSchema } from '../../components/schemas'

export const ApiModel = {
  listChangeRequestsResponse200: t.Object({
    action: t.Literal('listChangeRequests', { description: 'The id of the action' }),
    data: t.Object({ rules: t.Array(ChangeRequestSchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
