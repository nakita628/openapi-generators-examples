import { t, type UnwrapSchema } from 'elysia'

export const CachekeyModel = {
  postCachekeyInvalidateResponse400: t.Object({ message: t.Optional(t.String()) }),
  postCachekeyInvalidateResponse500: t.Object({ message: t.Optional(t.String()) }),
} as const

export type CachekeyModel = {
  [k in keyof typeof CachekeyModel]: UnwrapSchema<(typeof CachekeyModel)[k]>
}
