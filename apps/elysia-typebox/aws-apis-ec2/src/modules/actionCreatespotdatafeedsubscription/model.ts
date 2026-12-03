import { t, type UnwrapSchema } from 'elysia'

export const ActionCreatespotdatafeedsubscriptionModel = {
  GET_CreateSpotDatafeedSubscriptionQuery: t.Object({
    Bucket: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Prefix: t.Optional(t.String()),
    Action: t.Literal('CreateSpotDatafeedSubscription'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateSpotDatafeedSubscriptionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateSpotDatafeedSubscriptionQuery: t.Object({
    Action: t.Literal('CreateSpotDatafeedSubscription'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateSpotDatafeedSubscriptionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatespotdatafeedsubscriptionModel = {
  [k in keyof typeof ActionCreatespotdatafeedsubscriptionModel]: UnwrapSchema<
    (typeof ActionCreatespotdatafeedsubscriptionModel)[k]
  >
}
