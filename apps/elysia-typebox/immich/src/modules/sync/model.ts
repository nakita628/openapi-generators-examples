import { t, type UnwrapSchema } from 'elysia'
import { SyncAckDtoSchema } from '../../components/schemas'

export const SyncModel = { getSyncAckResponse200: t.Array(SyncAckDtoSchema) } as const

export type SyncModel = { [k in keyof typeof SyncModel]: UnwrapSchema<(typeof SyncModel)[k]> }
