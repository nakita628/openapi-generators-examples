import { t, type UnwrapSchema } from 'elysia'
import { AddIpamOperatingRegionSchema, TagSpecificationSchema } from '../../components/schemas'

export const ActionCreateipamModel = {
  GET_CreateIpamQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    Description: t.Optional(t.String()),
    OperatingRegion: t.Optional(
      t.Array(AddIpamOperatingRegionSchema, { minItems: 0, maxItems: 50 }),
    ),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    ClientToken: t.Optional(t.String()),
    Action: t.Literal('CreateIpam'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateIpamHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateIpamQuery: t.Object({
    Action: t.Literal('CreateIpam'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateIpamHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateipamModel = {
  [k in keyof typeof ActionCreateipamModel]: UnwrapSchema<(typeof ActionCreateipamModel)[k]>
}
