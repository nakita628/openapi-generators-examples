import { t, type UnwrapSchema } from 'elysia'

export const FaviconIcoModel = { favico_favicon_ico_getResponse200: t.Unknown() } as const

export type FaviconIcoModel = {
  [k in keyof typeof FaviconIcoModel]: UnwrapSchema<(typeof FaviconIcoModel)[k]>
}
