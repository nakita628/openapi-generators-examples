import { t, type UnwrapSchema } from 'elysia'
import { MediaProviderSchema } from '../../components/schemas'

export const SettingsModel = {
  UpdateMediaProvidersBody: t.Array(MediaProviderSchema, { description: '' }),
  DeleteMediaProvidersParams: t.Object({ ProviderName: t.String() }),
  GetProfilePhotoQuery: t.Object({ format: t.Optional(t.String()) }),
  UpdateProfilePhotoBody: t.Form({ File: t.File() }),
} as const

export type SettingsModel = {
  [k in keyof typeof SettingsModel]: UnwrapSchema<(typeof SettingsModel)[k]>
}
