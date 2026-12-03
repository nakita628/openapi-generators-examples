import { t, type UnwrapSchema } from 'elysia'

export const OsBrowsersModel = {
  osBrowsersQuery: t.Object({ os: t.Optional(t.String()) }),
} as const

export type OsBrowsersModel = {
  [k in keyof typeof OsBrowsersModel]: UnwrapSchema<(typeof OsBrowsersModel)[k]>
}
