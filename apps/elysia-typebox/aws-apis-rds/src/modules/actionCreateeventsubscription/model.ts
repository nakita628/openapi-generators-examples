import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionCreateeventsubscriptionModel = {
  GET_CreateEventSubscriptionQuery: t.Object({
    SubscriptionName: t.String(),
    SnsTopicArn: t.String(),
    SourceType: t.Optional(t.String()),
    EventCategories: t.Optional(t.Array(t.String())),
    SourceIds: t.Optional(t.Array(t.String())),
    Enabled: t.Optional(t.Boolean()),
    Tags: t.Optional(
      t.Array(t.Intersect([TagSchema, t.Unknown()]), {
        description:
          'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
      }),
    ),
    Action: t.Literal('CreateEventSubscription'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_CreateEventSubscriptionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateEventSubscriptionQuery: t.Object({
    Action: t.Literal('CreateEventSubscription'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_CreateEventSubscriptionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateeventsubscriptionModel = {
  [k in keyof typeof ActionCreateeventsubscriptionModel]: UnwrapSchema<
    (typeof ActionCreateeventsubscriptionModel)[k]
  >
}
