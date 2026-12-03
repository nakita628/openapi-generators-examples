import { t, type UnwrapSchema } from 'elysia'

export const ReolinkModel = {
  reolink_detect_reolink_detect_getQuery: t.Object({
    host: t.Optional(t.String({ title: 'Host', default: '' })),
    username: t.Optional(t.String({ title: 'Username', default: '' })),
    password: t.Optional(t.String({ title: 'Password', default: '' })),
  }),
  reolink_detect_reolink_detect_getResponse200: t.Unknown(),
} as const

export type ReolinkModel = {
  [k in keyof typeof ReolinkModel]: UnwrapSchema<(typeof ReolinkModel)[k]>
}
