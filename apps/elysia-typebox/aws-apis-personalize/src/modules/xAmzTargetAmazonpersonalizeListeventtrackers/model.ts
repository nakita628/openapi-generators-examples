import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonpersonalizeListeventtrackersModel = {
  ListEventTrackersQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListEventTrackersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonPersonalize.ListEventTrackers'),
  }),
} as const

export type XAmzTargetAmazonpersonalizeListeventtrackersModel = {
  [k in keyof typeof XAmzTargetAmazonpersonalizeListeventtrackersModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonpersonalizeListeventtrackersModel)[k]
  >
}
