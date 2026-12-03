import { t, type UnwrapSchema } from 'elysia'
import { BlockDeviceMappingSchema, TagSpecificationSchema } from '../../components/schemas'

export const ActionCreateimageModel = {
  GET_CreateImageQuery: t.Object({
    BlockDeviceMapping: t.Optional(t.Array(t.Intersect([BlockDeviceMappingSchema, t.Unknown()]))),
    Description: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    InstanceId: t.String(),
    Name: t.String(),
    NoReboot: t.Optional(t.Boolean()),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    Action: t.Literal('CreateImage'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateImageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateImageQuery: t.Object({
    Action: t.Literal('CreateImage'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateImageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateimageModel = {
  [k in keyof typeof ActionCreateimageModel]: UnwrapSchema<(typeof ActionCreateimageModel)[k]>
}
