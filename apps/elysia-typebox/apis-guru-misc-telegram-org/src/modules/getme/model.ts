import { t, type UnwrapSchema } from 'elysia'
import { UserSchema } from '../../components/schemas'

export const GetmeModel = {
  postGetMeResponse200: t.Object({ ok: t.Boolean({ default: true }), result: UserSchema }),
} as const

export type GetmeModel = { [k in keyof typeof GetmeModel]: UnwrapSchema<(typeof GetmeModel)[k]> }
