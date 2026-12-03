import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetTrentserviceDescribecustomkeystoresModel = {
  DescribeCustomKeyStoresQuery: t.Object({
    Limit: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
  }),
  DescribeCustomKeyStoresHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('TrentService.DescribeCustomKeyStores'),
  }),
} as const

export type XAmzTargetTrentserviceDescribecustomkeystoresModel = {
  [k in keyof typeof XAmzTargetTrentserviceDescribecustomkeystoresModel]: UnwrapSchema<
    (typeof XAmzTargetTrentserviceDescribecustomkeystoresModel)[k]
  >
}
