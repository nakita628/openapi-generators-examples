import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetRoute53domainsV20140515ListdomainsModel = {
  ListDomainsQuery: t.Object({ MaxItems: t.Optional(t.String()), Marker: t.Optional(t.String()) }),
  ListDomainsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Route53Domains_v20140515.ListDomains'),
  }),
} as const

export type XAmzTargetRoute53domainsV20140515ListdomainsModel = {
  [k in keyof typeof XAmzTargetRoute53domainsV20140515ListdomainsModel]: UnwrapSchema<
    (typeof XAmzTargetRoute53domainsV20140515ListdomainsModel)[k]
  >
}
