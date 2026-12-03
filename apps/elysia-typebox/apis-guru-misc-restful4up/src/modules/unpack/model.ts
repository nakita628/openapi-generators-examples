import { t, type UnwrapSchema } from 'elysia'

export const UnpackModel = {
  unpackBody: t.Form({ file: t.File({ description: 'file' }) }),
} as const

export type UnpackModel = { [k in keyof typeof UnpackModel]: UnwrapSchema<(typeof UnpackModel)[k]> }
