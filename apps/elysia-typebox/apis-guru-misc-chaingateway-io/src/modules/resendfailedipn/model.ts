import { t, type UnwrapSchema } from 'elysia'

export const ResendfailedipnModel = {
  resendFailedIPNHeaders: t.Object({
    authorization: t.String({ example: 'q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m' }),
  }),
} as const

export type ResendfailedipnModel = {
  [k in keyof typeof ResendfailedipnModel]: UnwrapSchema<(typeof ResendfailedipnModel)[k]>
}
