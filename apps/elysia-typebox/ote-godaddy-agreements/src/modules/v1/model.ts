import { t, type UnwrapSchema } from 'elysia'
import { LegalAgreementSchema } from '../../components/schemas'

export const V1Model = {
  getQuery: t.Object({ keys: t.Array(t.String()) }),
  getHeaders: t.Object({
    'x-private-label-id': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-market-id': t.Optional(t.String({ default: 'en-US' })),
  }),
  getResponse200: t.Array(LegalAgreementSchema),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
