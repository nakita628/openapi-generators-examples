import { t, type UnwrapSchema } from 'elysia'

export const MeModel = { postMeBody: t.Object({}) } as const

export type MeModel = { [k in keyof typeof MeModel]: UnwrapSchema<(typeof MeModel)[k]> }
