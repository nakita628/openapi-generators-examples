import { t, type UnwrapSchema } from 'elysia'
import { GroupInfoDtoSchema } from '../../components/schemas'

export const SyncplayModel = { SyncPlayGetGroupsResponse200: t.Array(GroupInfoDtoSchema) } as const

export type SyncplayModel = {
  [k in keyof typeof SyncplayModel]: UnwrapSchema<(typeof SyncplayModel)[k]>
}
