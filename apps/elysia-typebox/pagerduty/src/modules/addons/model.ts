import { t, type UnwrapSchema } from 'elysia'
import { AddonSchema, AddonReferenceSchema, PaginationSchema } from '../../components/schemas'

export const AddonsModel = {
  listAddonQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Boolean({ default: false })),
    'include[]': t.Optional(t.Literal('services')),
    'service_ids[]': t.Optional(t.Array(t.String(), { uniqueItems: true })),
    filter: t.Optional(
      t.UnionEnum(['full_page_addon', 'incident_show_addon'], { default: undefined }),
    ),
  }),
  listAddonHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listAddonResponse200: t.Intersect([
    PaginationSchema,
    t.Object({ addons: t.Array(AddonReferenceSchema) }),
  ]),
  listAddonResponse400: t.Unknown(),
  listAddonResponse401: t.Unknown(),
  listAddonResponse403: t.Unknown(),
  listAddonResponse429: t.Unknown(),
  createAddonHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  createAddonBody: t.Object({ addon: AddonSchema }),
  createAddonResponse201: t.Object({ addon: AddonReferenceSchema }),
  createAddonResponse400: t.Unknown(),
  createAddonResponse401: t.Unknown(),
  createAddonResponse403: t.Unknown(),
  createAddonResponse429: t.Unknown(),
  getAddonParams: t.Object({ id: t.String() }),
  getAddonHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getAddonResponse200: t.Object({ addon: AddonSchema }),
  getAddonResponse400: t.Unknown(),
  getAddonResponse401: t.Unknown(),
  getAddonResponse403: t.Unknown(),
  getAddonResponse404: t.Unknown(),
  getAddonResponse429: t.Unknown(),
  updateAddonParams: t.Object({ id: t.String() }),
  updateAddonHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateAddonBody: t.Object({ addon: AddonSchema }),
  updateAddonResponse200: t.Object({ addon: AddonSchema }),
  updateAddonResponse400: t.Unknown(),
  updateAddonResponse401: t.Unknown(),
  updateAddonResponse403: t.Unknown(),
  updateAddonResponse404: t.Unknown(),
  updateAddonResponse429: t.Unknown(),
  deleteAddonParams: t.Object({ id: t.String() }),
  deleteAddonHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  deleteAddonResponse401: t.Unknown(),
  deleteAddonResponse403: t.Unknown(),
  deleteAddonResponse404: t.Unknown(),
  deleteAddonResponse429: t.Unknown(),
} as const

export type AddonsModel = { [k in keyof typeof AddonsModel]: UnwrapSchema<(typeof AddonsModel)[k]> }
