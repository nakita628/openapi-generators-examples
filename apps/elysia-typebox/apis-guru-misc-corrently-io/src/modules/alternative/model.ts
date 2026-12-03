import { t, type UnwrapSchema } from 'elysia'
import { EaseeChargerSchema, OmmetersSchema } from '../../components/schemas'

export const AlternativeModel = {
  easeeSessionsQuery: t.Object({
    username: t.Optional(t.String()),
    password: t.Optional(t.String()),
  }),
  easeeSessionsResponse200: t.Array(EaseeChargerSchema),
  ocppSessionsResponse200: t.Array(EaseeChargerSchema),
  omActivitiesResponse200: t.Array(OmmetersSchema),
  omMetersResponse200: t.Array(OmmetersSchema),
  omReadingsResponse200: t.Array(OmmetersSchema),
} as const

export type AlternativeModel = {
  [k in keyof typeof AlternativeModel]: UnwrapSchema<(typeof AlternativeModel)[k]>
}
