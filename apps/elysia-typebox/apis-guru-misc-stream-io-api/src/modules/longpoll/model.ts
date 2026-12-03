import { t, type UnwrapSchema } from 'elysia'
import { ConnectRequestSchema } from '../../components/schemas'

export const LongpollModel = {
  LongPollQuery: t.Object({
    json: t.Optional(ConnectRequestSchema),
    connection_id: t.Optional(t.String({ maxLength: 36, writeOnly: true })),
  }),
} as const

export type LongpollModel = {
  [k in keyof typeof LongpollModel]: UnwrapSchema<(typeof LongpollModel)[k]>
}
