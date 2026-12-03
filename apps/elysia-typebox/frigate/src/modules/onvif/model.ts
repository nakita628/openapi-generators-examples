import { t, type UnwrapSchema } from 'elysia'

export const OnvifModel = {
  onvif_probe_onvif_probe_getQuery: t.Object({
    host: t.Optional(t.String({ title: 'Host' })),
    port: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Port', default: 80 })),
    username: t.Optional(t.String({ title: 'Username', default: '' })),
    password: t.Optional(t.String({ title: 'Password', default: '' })),
    test: t.Optional(t.Boolean({ title: 'Test', default: false })),
    auth_type: t.Optional(t.String({ title: 'Auth Type', default: 'basic' })),
  }),
  onvif_probe_onvif_probe_getResponse200: t.Unknown(),
} as const

export type OnvifModel = { [k in keyof typeof OnvifModel]: UnwrapSchema<(typeof OnvifModel)[k]> }
