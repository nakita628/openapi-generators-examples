import { t, type UnwrapSchema } from 'elysia'

export const LbheartbeatModel = {
  __lbheartbeat__Response200: t.Object({}, { title: 'SchemaNode' }),
} as const

export type LbheartbeatModel = {
  [k in keyof typeof LbheartbeatModel]: UnwrapSchema<(typeof LbheartbeatModel)[k]>
}
