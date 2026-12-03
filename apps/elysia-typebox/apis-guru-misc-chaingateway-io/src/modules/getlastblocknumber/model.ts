import { t, type UnwrapSchema } from 'elysia'

export const GetlastblocknumberModel = {
  getLastBlockNumberHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    authorization: t.String({ example: 'q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m' }),
  }),
} as const

export type GetlastblocknumberModel = {
  [k in keyof typeof GetlastblocknumberModel]: UnwrapSchema<(typeof GetlastblocknumberModel)[k]>
}
