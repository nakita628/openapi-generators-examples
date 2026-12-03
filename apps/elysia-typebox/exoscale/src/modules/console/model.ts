import { t, type UnwrapSchema } from 'elysia'

export const ConsoleModel = {
  getConsoleProxyUrlParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getConsoleProxyUrlResponse200: t.Object({
    url: t.Optional(t.String()),
    host: t.Optional(t.String()),
    path: t.Optional(t.String()),
  }),
} as const

export type ConsoleModel = {
  [k in keyof typeof ConsoleModel]: UnwrapSchema<(typeof ConsoleModel)[k]>
}
