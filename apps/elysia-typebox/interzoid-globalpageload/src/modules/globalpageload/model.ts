import { t, type UnwrapSchema } from 'elysia'

export const GlobalpageloadModel = {
  globalpageloadQuery: t.Object({ license: t.String(), origin: t.String(), url: t.String() }),
  globalpageloadResponse200: t.Object({
    Code: t.Optional(t.String()),
    Contents: t.Optional(t.String()),
    Credits: t.Optional(t.String()),
    Origin: t.Optional(t.String()),
    PageResponseStatus: t.Optional(t.String()),
    Seconds: t.Optional(t.String()),
  }),
} as const

export type GlobalpageloadModel = {
  [k in keyof typeof GlobalpageloadModel]: UnwrapSchema<(typeof GlobalpageloadModel)[k]>
}
