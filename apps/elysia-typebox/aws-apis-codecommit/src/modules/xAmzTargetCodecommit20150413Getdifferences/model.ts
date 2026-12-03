import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetCodecommit20150413GetdifferencesModel = {
  GetDifferencesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetDifferencesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('CodeCommit_20150413.GetDifferences'),
  }),
} as const

export type XAmzTargetCodecommit20150413GetdifferencesModel = {
  [k in keyof typeof XAmzTargetCodecommit20150413GetdifferencesModel]: UnwrapSchema<
    (typeof XAmzTargetCodecommit20150413GetdifferencesModel)[k]
  >
}
