import { t, type UnwrapSchema } from 'elysia'

export const GetsamplingrulesModel = {
  GetSamplingRulesQuery: t.Object({ NextToken: t.Optional(t.String()) }),
  GetSamplingRulesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetSamplingRulesBody: t.Object({
    NextToken: t.Optional(t.String({ description: 'Pagination token.' })),
  }),
} as const

export type GetsamplingrulesModel = {
  [k in keyof typeof GetsamplingrulesModel]: UnwrapSchema<(typeof GetsamplingrulesModel)[k]>
}
