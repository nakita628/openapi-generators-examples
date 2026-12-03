import { t, type UnwrapSchema } from 'elysia'
import { Example113Schema } from '../../components/schemas'

export const ConfiguredNetworksModel = {
  GetSavedNetworksResponse200: t.Array(Example113Schema),
} as const

export type ConfiguredNetworksModel = {
  [k in keyof typeof ConfiguredNetworksModel]: UnwrapSchema<(typeof ConfiguredNetworksModel)[k]>
}
