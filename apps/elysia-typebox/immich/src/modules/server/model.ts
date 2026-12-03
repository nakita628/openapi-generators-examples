import { t, type UnwrapSchema } from 'elysia'
import { ServerVersionHistoryResponseDtoSchema } from '../../components/schemas'

export const ServerModel = {
  getVersionHistoryResponse200: t.Array(ServerVersionHistoryResponseDtoSchema),
} as const

export type ServerModel = { [k in keyof typeof ServerModel]: UnwrapSchema<(typeof ServerModel)[k]> }
