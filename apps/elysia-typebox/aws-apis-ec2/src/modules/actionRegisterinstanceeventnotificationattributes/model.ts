import { t, type UnwrapSchema } from 'elysia'
import { BooleanSchema, InstanceTagKeySetSchema } from '../../components/schemas'

export const ActionRegisterinstanceeventnotificationattributesModel = {
  GET_RegisterInstanceEventNotificationAttributesQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    InstanceTagAttribute: t.Optional(
      t.ObjectString(
        {
          IncludeAllTagsOfInstance: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          InstanceTagKeys: t.Optional(t.Intersect([InstanceTagKeySetSchema, t.Unknown()])),
        },
        {
          description:
            'Information about the tag keys to register for the current Region. You can either specify individual tag keys or register all tag keys in the current Region. You must specify either <code>IncludeAllTagsOfInstance</code> or <code>InstanceTagKeys</code> in the request',
        },
      ),
    ),
    Action: t.Literal('RegisterInstanceEventNotificationAttributes'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_RegisterInstanceEventNotificationAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RegisterInstanceEventNotificationAttributesQuery: t.Object({
    Action: t.Literal('RegisterInstanceEventNotificationAttributes'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_RegisterInstanceEventNotificationAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRegisterinstanceeventnotificationattributesModel = {
  [k in keyof typeof ActionRegisterinstanceeventnotificationattributesModel]: UnwrapSchema<
    (typeof ActionRegisterinstanceeventnotificationattributesModel)[k]
  >
}
