import { t, type UnwrapSchema } from 'elysia'
import { BooleanSchema, InstanceTagKeySetSchema } from '../../components/schemas'

export const ActionDeregisterinstanceeventnotificationattributesModel = {
  GET_DeregisterInstanceEventNotificationAttributesQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    InstanceTagAttribute: t.Optional(
      t.ObjectString(
        {
          IncludeAllTagsOfInstance: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          InstanceTagKeys: t.Optional(t.Intersect([InstanceTagKeySetSchema, t.Unknown()])),
        },
        {
          description:
            'Information about the tag keys to deregister for the current Region. You can either specify individual tag keys or deregister all tag keys in the current Region. You must specify either <code>IncludeAllTagsOfInstance</code> or <code>InstanceTagKeys</code> in the request',
        },
      ),
    ),
    Action: t.Literal('DeregisterInstanceEventNotificationAttributes'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeregisterInstanceEventNotificationAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeregisterInstanceEventNotificationAttributesQuery: t.Object({
    Action: t.Literal('DeregisterInstanceEventNotificationAttributes'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeregisterInstanceEventNotificationAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeregisterinstanceeventnotificationattributesModel = {
  [k in keyof typeof ActionDeregisterinstanceeventnotificationattributesModel]: UnwrapSchema<
    (typeof ActionDeregisterinstanceeventnotificationattributesModel)[k]
  >
}
