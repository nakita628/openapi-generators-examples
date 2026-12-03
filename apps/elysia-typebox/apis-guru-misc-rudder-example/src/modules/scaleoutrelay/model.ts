import { t, type UnwrapSchema } from 'elysia'

export const ScaleoutrelayModel = {
  demoteToNodeParams: t.Object({
    nodeId: t.String({ example: '9a1773c9-0889-40b6-be89-f6504443ac1b' }),
  }),
  demoteToNodeResponse200: t.Object({
    action: t.Literal('demoteToNode', { description: 'The id of the action' }),
    data: t.String({
      example: '17dadf50-6056-4c8b-a935-6b97d14b89a7',
      description: 'Success or error message',
    }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  promoteToRelayParams: t.Object({
    nodeId: t.String({ example: '9a1773c9-0889-40b6-be89-f6504443ac1b' }),
  }),
  promoteToRelayResponse200: t.Object({
    action: t.Literal('promoteToRelay', { description: 'The id of the action' }),
    data: t.String({
      example: '17dadf50-6056-4c8b-a935-6b97d14b89a7',
      description: 'Success or error message',
    }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
} as const

export type ScaleoutrelayModel = {
  [k in keyof typeof ScaleoutrelayModel]: UnwrapSchema<(typeof ScaleoutrelayModel)[k]>
}
