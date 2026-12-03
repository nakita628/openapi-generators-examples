import { t, type UnwrapSchema } from 'elysia'
import { BooleanSchema } from '../../components/schemas'

export const ActionModifyvolumeattributeModel = {
  GET_ModifyVolumeAttributeQuery: t.Object({
    AutoEnableIO: t.Optional(
      t.ObjectString(
        { Value: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
        { description: 'Describes a value for a resource attribute that is a Boolean value.' },
      ),
    ),
    VolumeId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('ModifyVolumeAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyVolumeAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyVolumeAttributeQuery: t.Object({
    Action: t.Literal('ModifyVolumeAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyVolumeAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyvolumeattributeModel = {
  [k in keyof typeof ActionModifyvolumeattributeModel]: UnwrapSchema<
    (typeof ActionModifyvolumeattributeModel)[k]
  >
}
