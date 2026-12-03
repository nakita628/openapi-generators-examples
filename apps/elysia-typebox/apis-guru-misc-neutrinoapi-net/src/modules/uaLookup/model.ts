import { t, type UnwrapSchema } from 'elysia'

export const UaLookupModel = {
  UALookupQuery: t.Object({
    ua: t.String(),
    'ua-version': t.Optional(t.String()),
    'ua-platform': t.Optional(t.String()),
    'ua-platform-version': t.Optional(t.String()),
    'ua-mobile': t.Optional(t.String()),
    'device-model': t.Optional(t.String()),
    'device-brand': t.Optional(t.String()),
  }),
} as const

export type UaLookupModel = {
  [k in keyof typeof UaLookupModel]: UnwrapSchema<(typeof UaLookupModel)[k]>
}
