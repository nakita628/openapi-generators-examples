import { t, type UnwrapSchema } from 'elysia'

export const ProfilesModel = { get_profiles_profiles_getResponse200: t.Unknown() } as const

export type ProfilesModel = {
  [k in keyof typeof ProfilesModel]: UnwrapSchema<(typeof ProfilesModel)[k]>
}
