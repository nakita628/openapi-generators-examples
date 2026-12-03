import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwskendrafrontendserviceListquerysuggestionsblocklistsModel = {
  ListQuerySuggestionsBlockListsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListQuerySuggestionsBlockListsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSKendraFrontendService.ListQuerySuggestionsBlockLists'),
  }),
} as const

export type XAmzTargetAwskendrafrontendserviceListquerysuggestionsblocklistsModel = {
  [
    k in keyof typeof XAmzTargetAwskendrafrontendserviceListquerysuggestionsblocklistsModel
  ]: UnwrapSchema<(typeof XAmzTargetAwskendrafrontendserviceListquerysuggestionsblocklistsModel)[k]>
}
