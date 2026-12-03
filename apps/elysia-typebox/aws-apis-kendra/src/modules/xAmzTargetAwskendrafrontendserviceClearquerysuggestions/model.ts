import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwskendrafrontendserviceClearquerysuggestionsModel = {
  ClearQuerySuggestionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSKendraFrontendService.ClearQuerySuggestions'),
  }),
} as const

export type XAmzTargetAwskendrafrontendserviceClearquerysuggestionsModel = {
  [k in keyof typeof XAmzTargetAwskendrafrontendserviceClearquerysuggestionsModel]: UnwrapSchema<
    (typeof XAmzTargetAwskendrafrontendserviceClearquerysuggestionsModel)[k]
  >
}
