import { t, type UnwrapSchema } from 'elysia'

export const ProfileModel = {
  profile_profile_getResponse200: t.Unknown(),
  get_active_profile_profile_active_getResponse200: t.Unknown(),
} as const

export type ProfileModel = {
  [k in keyof typeof ProfileModel]: UnwrapSchema<(typeof ProfileModel)[k]>
}
