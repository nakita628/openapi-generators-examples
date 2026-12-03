import { t, type UnwrapSchema } from 'elysia'

export const StringtofileModel = { StringToFileResponse200: t.File() } as const

export type StringtofileModel = {
  [k in keyof typeof StringtofileModel]: UnwrapSchema<(typeof StringtofileModel)[k]>
}
