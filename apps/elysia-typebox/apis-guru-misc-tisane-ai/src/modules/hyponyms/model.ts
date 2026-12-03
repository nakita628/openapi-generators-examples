import { t, type UnwrapSchema } from 'elysia'

export const HyponymsModel = {
  listHyponymsQuery: t.Object({
    family: t.Optional(t.String({ example: '{family_id}' })),
    maxLevel: t.Optional(t.String({ example: '{max_number_of_levels}' })),
  }),
  listHyponymsHeaders: t.Object({
    'ocp-apim-subscription-key': t.Optional(t.String({ example: '{{apiKey}}' })),
  }),
} as const

export type HyponymsModel = {
  [k in keyof typeof HyponymsModel]: UnwrapSchema<(typeof HyponymsModel)[k]>
}
