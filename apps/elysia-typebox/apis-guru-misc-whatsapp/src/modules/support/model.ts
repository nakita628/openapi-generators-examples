import { t, type UnwrapSchema } from 'elysia'

export const SupportModel = { GetSupportInfoResponse200: t.Object({}) } as const

export type SupportModel = {
  [k in keyof typeof SupportModel]: UnwrapSchema<(typeof SupportModel)[k]>
}
