import { t, type UnwrapSchema } from 'elysia'

export const HeartbeatModel = {
  __heartbeat__Response200: t.Record(t.String(), t.Unknown(), { title: 'SchemaNode' }),
  __heartbeat__Response503: t.Record(t.String(), t.Unknown(), { title: 'SchemaNode' }),
} as const

export type HeartbeatModel = {
  [k in keyof typeof HeartbeatModel]: UnwrapSchema<(typeof HeartbeatModel)[k]>
}
