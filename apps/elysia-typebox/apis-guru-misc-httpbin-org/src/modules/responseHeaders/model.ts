import { t, type UnwrapSchema } from 'elysia'

export const ResponseHeadersModel = {
  getResponseHeadersQuery: t.Object({ freeform: t.Optional(t.String()) }),
  postResponseHeadersQuery: t.Object({ freeform: t.Optional(t.String()) }),
} as const

export type ResponseHeadersModel = {
  [k in keyof typeof ResponseHeadersModel]: UnwrapSchema<(typeof ResponseHeadersModel)[k]>
}
