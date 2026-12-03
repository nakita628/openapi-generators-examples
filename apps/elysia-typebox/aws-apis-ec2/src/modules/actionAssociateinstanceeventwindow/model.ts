import { t, type UnwrapSchema } from 'elysia'
import {
  DedicatedHostIdListSchema,
  InstanceIdListSchema,
  TagListSchema,
} from '../../components/schemas'

export const ActionAssociateinstanceeventwindowModel = {
  GET_AssociateInstanceEventWindowQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    InstanceEventWindowId: t.String(),
    AssociationTarget: t.ObjectString(
      {
        InstanceIds: t.Optional(t.Intersect([InstanceIdListSchema, t.Unknown()])),
        InstanceTags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
        DedicatedHostIds: t.Optional(t.Intersect([DedicatedHostIdListSchema, t.Unknown()])),
      },
      {
        description:
          'One or more targets associated with the specified event window. Only one <i>type</i> of target (instance ID, instance tag, or Dedicated Host ID) can be associated with an event window.',
      },
    ),
    Action: t.Literal('AssociateInstanceEventWindow'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_AssociateInstanceEventWindowHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AssociateInstanceEventWindowQuery: t.Object({
    Action: t.Literal('AssociateInstanceEventWindow'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_AssociateInstanceEventWindowHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAssociateinstanceeventwindowModel = {
  [k in keyof typeof ActionAssociateinstanceeventwindowModel]: UnwrapSchema<
    (typeof ActionAssociateinstanceeventwindowModel)[k]
  >
}
