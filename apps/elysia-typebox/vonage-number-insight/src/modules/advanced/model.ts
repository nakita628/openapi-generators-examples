import { t, type UnwrapSchema } from 'elysia'
import {
  NiResponseAsyncSchema,
  NiResponseJsonAdvancedRoamingUnknownSchema,
  NiResponseJsonAdvancedSyncSchema,
} from '../../components/schemas'

export const AdvancedModel = {
  getNumberInsightAsyncParams: t.Object({
    format: t.UnionEnum(['json', 'xml'], { default: undefined }),
  }),
  getNumberInsightAsyncQuery: t.Object({
    callback: t.String(),
    number: t.String({ pattern: '^[0-9-+\\(\\)\\s]*$' }),
    country: t.Optional(t.String({ pattern: '[A-Z]{2}' })),
    cnam: t.Optional(t.Boolean({ default: false })),
    ip: t.Optional(t.String()),
  }),
  getNumberInsightAsyncResponse200: NiResponseAsyncSchema,
  getNumberInsightAdvancedParams: t.Object({
    format: t.UnionEnum(['json', 'xml'], { default: undefined }),
  }),
  getNumberInsightAdvancedQuery: t.Object({
    real_time_data: t.Optional(t.Boolean()),
    number: t.String({ pattern: '^[0-9-+\\(\\)\\s]*$' }),
    country: t.Optional(t.String({ pattern: '[A-Z]{2}' })),
    cnam: t.Optional(t.Boolean({ default: false })),
    ip: t.Optional(t.String()),
  }),
  getNumberInsightAdvancedResponse200: t.Union([
    NiResponseJsonAdvancedSyncSchema,
    NiResponseJsonAdvancedRoamingUnknownSchema,
  ]),
} as const

export type AdvancedModel = {
  [k in keyof typeof AdvancedModel]: UnwrapSchema<(typeof AdvancedModel)[k]>
}
