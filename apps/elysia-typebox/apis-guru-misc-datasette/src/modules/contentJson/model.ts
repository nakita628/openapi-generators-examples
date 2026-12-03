import { t, type UnwrapSchema } from 'elysia'

export const ContentJsonModel = {
  queryQuery: t.Object({ sql: t.String(), _shape: t.Literal('array') }),
  queryResponse200: t.Array(t.Object({})),
} as const

export type ContentJsonModel = {
  [k in keyof typeof ContentJsonModel]: UnwrapSchema<(typeof ContentJsonModel)[k]>
}
