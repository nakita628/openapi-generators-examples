import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetTrentserviceListkeysModel = {
  ListKeysQuery: t.Object({ Limit: t.Optional(t.String()), Marker: t.Optional(t.String()) }),
  ListKeysHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('TrentService.ListKeys'),
  }),
} as const

export type XAmzTargetTrentserviceListkeysModel = {
  [k in keyof typeof XAmzTargetTrentserviceListkeysModel]: UnwrapSchema<
    (typeof XAmzTargetTrentserviceListkeysModel)[k]
  >
}
