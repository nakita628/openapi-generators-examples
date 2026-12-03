import { t, type UnwrapSchema } from 'elysia'
import {
  AddIpamOperatingRegionSchema,
  RemoveIpamOperatingRegionSchema,
} from '../../components/schemas'

export const ActionModifyipamresourcediscoveryModel = {
  GET_ModifyIpamResourceDiscoveryQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    IpamResourceDiscoveryId: t.String(),
    Description: t.Optional(t.String()),
    AddOperatingRegion: t.Optional(
      t.Array(AddIpamOperatingRegionSchema, { minItems: 0, maxItems: 50 }),
    ),
    RemoveOperatingRegion: t.Optional(
      t.Array(RemoveIpamOperatingRegionSchema, { minItems: 0, maxItems: 50 }),
    ),
    Action: t.Literal('ModifyIpamResourceDiscovery'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyIpamResourceDiscoveryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyIpamResourceDiscoveryQuery: t.Object({
    Action: t.Literal('ModifyIpamResourceDiscovery'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyIpamResourceDiscoveryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyipamresourcediscoveryModel = {
  [k in keyof typeof ActionModifyipamresourcediscoveryModel]: UnwrapSchema<
    (typeof ActionModifyipamresourcediscoveryModel)[k]
  >
}
