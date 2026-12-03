import { t, type UnwrapSchema } from 'elysia'

export const ProfilesModel = {
  getProfilesByProfileIdParams: t.Object({ profileId: t.String() }),
  optionsProfilesByProfileIdParams: t.Object({ profileId: t.String() }),
  patchProfilesByProfileIdParams: t.Object({ profileId: t.String() }),
} as const

export type ProfilesModel = {
  [k in keyof typeof ProfilesModel]: UnwrapSchema<(typeof ProfilesModel)[k]>
}
