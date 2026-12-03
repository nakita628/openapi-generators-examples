import { t, type UnwrapSchema } from 'elysia'

export const DetectModel = {
  postDetectBody: t.String({ example: 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx' }),
} as const

export type DetectModel = { [k in keyof typeof DetectModel]: UnwrapSchema<(typeof DetectModel)[k]> }
