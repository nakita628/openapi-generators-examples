import { t, type UnwrapSchema } from 'elysia'
import { InputCompanySchema, SimilarCompanySchema } from '../../components/schemas'

export const SimilarModel = {
  getSimilarQuery: t.Object({ link: t.String(), page: t.Optional(t.String({ default: '0' })) }),
  getSimilarResponse200: t.Object({
    calls_per_month: t.Optional(t.String()),
    companies: t.Optional(t.Array(SimilarCompanySchema)),
    count_remaining: t.Optional(t.String()),
    input_company: t.Optional(InputCompanySchema),
    renewal_date: t.Optional(t.String()),
  }),
} as const

export type SimilarModel = {
  [k in keyof typeof SimilarModel]: UnwrapSchema<(typeof SimilarModel)[k]>
}
