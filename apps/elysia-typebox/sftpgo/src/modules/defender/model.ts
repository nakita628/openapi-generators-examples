import { t, type UnwrapSchema } from 'elysia'
import { DefenderEntrySchema } from '../../components/schemas'

export const DefenderModel = {
  get_defender_hostsResponse200: t.Array(DefenderEntrySchema),
  get_defender_host_by_idParams: t.Object({ id: t.String() }),
  delete_defender_host_by_idParams: t.Object({ id: t.String() }),
} as const

export type DefenderModel = {
  [k in keyof typeof DefenderModel]: UnwrapSchema<(typeof DefenderModel)[k]>
}
