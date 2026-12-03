import { t, type UnwrapSchema } from 'elysia'

export const ProfilePictureModel = {
  uploadUserProfilePictureParams: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type ProfilePictureModel = {
  [k in keyof typeof ProfilePictureModel]: UnwrapSchema<(typeof ProfilePictureModel)[k]>
}
