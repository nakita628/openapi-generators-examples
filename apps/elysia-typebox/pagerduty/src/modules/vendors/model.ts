import { t, type UnwrapSchema } from 'elysia'
import { PaginationSchema, VendorSchema } from '../../components/schemas'

export const VendorsModel = {
  listVendorsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Boolean({ default: false })),
  }),
  listVendorsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listVendorsResponse200: t.Intersect([
    PaginationSchema,
    t.Object({ vendors: t.Array(VendorSchema) }),
  ]),
  listVendorsResponse400: t.Unknown(),
  listVendorsResponse401: t.Unknown(),
  listVendorsResponse403: t.Unknown(),
  listVendorsResponse429: t.Unknown(),
  getVendorParams: t.Object({ id: t.String() }),
  getVendorHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getVendorResponse200: t.Object({ vendor: t.Array(VendorSchema) }),
  getVendorResponse400: t.Unknown(),
  getVendorResponse401: t.Unknown(),
  getVendorResponse403: t.Unknown(),
  getVendorResponse404: t.Unknown(),
  getVendorResponse429: t.Unknown(),
} as const

export type VendorsModel = {
  [k in keyof typeof VendorsModel]: UnwrapSchema<(typeof VendorsModel)[k]>
}
