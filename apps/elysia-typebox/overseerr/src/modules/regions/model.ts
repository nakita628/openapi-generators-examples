import { t, type UnwrapSchema } from 'elysia'

export const RegionsModel = {
  getRegionsResponse200: t.Array(
    t.Object({
      iso_3166_1: t.Optional(t.String({ example: 'US' })),
      english_name: t.Optional(t.String({ example: 'United States of America' })),
    }),
  ),
} as const

export type RegionsModel = {
  [k in keyof typeof RegionsModel]: UnwrapSchema<(typeof RegionsModel)[k]>
}
