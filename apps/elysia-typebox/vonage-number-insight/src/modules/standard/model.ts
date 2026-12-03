import { t, type UnwrapSchema } from 'elysia'
import { NiResponseJsonStandardSchema } from '../../components/schemas'

export const StandardModel = {
  getNumberInsightStandardParams: t.Object({
    format: t.UnionEnum(['json', 'xml'], { default: undefined }),
  }),
  getNumberInsightStandardQuery: t.Object({
    number: t.String({ pattern: '^[0-9-+\\(\\)\\s]*$' }),
    country: t.Optional(t.String({ pattern: '[A-Z]{2}' })),
    cnam: t.Optional(t.Boolean({ default: false })),
  }),
  getNumberInsightStandardResponse200: NiResponseJsonStandardSchema,
} as const

export type StandardModel = {
  [k in keyof typeof StandardModel]: UnwrapSchema<(typeof StandardModel)[k]>
}
