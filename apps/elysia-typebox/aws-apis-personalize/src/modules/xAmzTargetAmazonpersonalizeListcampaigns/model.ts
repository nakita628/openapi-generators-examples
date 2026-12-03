import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonpersonalizeListcampaignsModel = {
  ListCampaignsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListCampaignsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonPersonalize.ListCampaigns'),
  }),
} as const

export type XAmzTargetAmazonpersonalizeListcampaignsModel = {
  [k in keyof typeof XAmzTargetAmazonpersonalizeListcampaignsModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonpersonalizeListcampaignsModel)[k]
  >
}
