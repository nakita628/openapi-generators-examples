import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetTrentserviceListretirablegrantsModel = {
  ListRetirableGrantsQuery: t.Object({
    Limit: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
  }),
  ListRetirableGrantsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('TrentService.ListRetirableGrants'),
  }),
} as const

export type XAmzTargetTrentserviceListretirablegrantsModel = {
  [k in keyof typeof XAmzTargetTrentserviceListretirablegrantsModel]: UnwrapSchema<
    (typeof XAmzTargetTrentserviceListretirablegrantsModel)[k]
  >
}
