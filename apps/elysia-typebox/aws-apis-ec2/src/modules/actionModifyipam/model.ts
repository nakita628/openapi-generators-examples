import { t, type UnwrapSchema } from 'elysia'
import {
  AddIpamOperatingRegionSchema,
  RemoveIpamOperatingRegionSchema,
} from '../../components/schemas'

export const ActionModifyipamModel = {
  GET_ModifyIpamQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    IpamId: t.String(),
    Description: t.Optional(t.String()),
    AddOperatingRegion: t.Optional(
      t.Array(AddIpamOperatingRegionSchema, { minItems: 0, maxItems: 50 }),
    ),
    RemoveOperatingRegion: t.Optional(
      t.Array(RemoveIpamOperatingRegionSchema, { minItems: 0, maxItems: 50 }),
    ),
    Action: t.Literal('ModifyIpam'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyIpamHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyIpamQuery: t.Object({
    Action: t.Literal('ModifyIpam'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyIpamHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyipamModel = {
  [k in keyof typeof ActionModifyipamModel]: UnwrapSchema<(typeof ActionModifyipamModel)[k]>
}
