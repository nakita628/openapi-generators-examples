import { t, type UnwrapSchema } from 'elysia'
import { OnlineStatusResponseSchema } from '../../components/schemas'

export const UserModel = {
  postUserOnlinestatusBody: t.Array(t.String(), { example: ['user1', 'user2', 'user3'] }),
  postUserOnlinestatusResponse200: t.Array(OnlineStatusResponseSchema),
  getUserSystemuidsResponse200: t.Array(t.String(), { example: ['system', 'admin', 'bot'] }),
} as const

export type UserModel = { [k in keyof typeof UserModel]: UnwrapSchema<(typeof UserModel)[k]> }
