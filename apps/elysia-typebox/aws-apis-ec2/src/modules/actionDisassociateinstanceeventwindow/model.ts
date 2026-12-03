import { t, type UnwrapSchema } from 'elysia'
import {
  DedicatedHostIdListSchema,
  InstanceIdListSchema,
  TagListSchema,
} from '../../components/schemas'

export const ActionDisassociateinstanceeventwindowModel = {
  GET_DisassociateInstanceEventWindowQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    InstanceEventWindowId: t.String(),
    AssociationTarget: t.ObjectString(
      {
        InstanceIds: t.Optional(t.Intersect([InstanceIdListSchema, t.Unknown()])),
        InstanceTags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
        DedicatedHostIds: t.Optional(t.Intersect([DedicatedHostIdListSchema, t.Unknown()])),
      },
      { description: 'The targets to disassociate from the specified event window.' },
    ),
    Action: t.Literal('DisassociateInstanceEventWindow'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DisassociateInstanceEventWindowHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DisassociateInstanceEventWindowQuery: t.Object({
    Action: t.Literal('DisassociateInstanceEventWindow'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DisassociateInstanceEventWindowHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDisassociateinstanceeventwindowModel = {
  [k in keyof typeof ActionDisassociateinstanceeventwindowModel]: UnwrapSchema<
    (typeof ActionDisassociateinstanceeventwindowModel)[k]
  >
}
