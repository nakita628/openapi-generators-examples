import { t, type UnwrapSchema } from 'elysia'

export const GetProfileModel = { postGet_profileBody: t.Object({}) } as const

export type GetProfileModel = {
  [k in keyof typeof GetProfileModel]: UnwrapSchema<(typeof GetProfileModel)[k]>
}
