import { t, type UnwrapSchema } from 'elysia'
import { MethodsSchema } from '../../components/schemas'

export const MethodsModel = {
  methodsResponse200: t.Object({
    action: t.Literal('listTechniques', { description: 'The id of the action' }),
    data: t.Object({ methods: MethodsSchema }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  reloadMethodsResponse200: t.Object({
    action: t.Literal('listTechniques', { description: 'The id of the action' }),
    data: t.Object({ methods: MethodsSchema }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
} as const

export type MethodsModel = {
  [k in keyof typeof MethodsModel]: UnwrapSchema<(typeof MethodsModel)[k]>
}
