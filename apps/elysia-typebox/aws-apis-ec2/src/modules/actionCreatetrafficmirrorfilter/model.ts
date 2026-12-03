import { t, type UnwrapSchema } from 'elysia'
import { TagSpecificationSchema } from '../../components/schemas'

export const ActionCreatetrafficmirrorfilterModel = {
  GET_CreateTrafficMirrorFilterQuery: t.Object({
    Description: t.Optional(t.String()),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    ClientToken: t.Optional(t.String()),
    Action: t.Literal('CreateTrafficMirrorFilter'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateTrafficMirrorFilterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateTrafficMirrorFilterQuery: t.Object({
    Action: t.Literal('CreateTrafficMirrorFilter'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateTrafficMirrorFilterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatetrafficmirrorfilterModel = {
  [k in keyof typeof ActionCreatetrafficmirrorfilterModel]: UnwrapSchema<
    (typeof ActionCreatetrafficmirrorfilterModel)[k]
  >
}
