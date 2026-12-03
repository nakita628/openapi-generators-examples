import { t, type UnwrapSchema } from 'elysia'

export const DomainsModel = {
  get_search_domain_itemQuery: t.Object({
    api_key: t.Optional(t.String()),
    date: t.Optional(t.String()),
    page: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 50 })),
    domain: t.Optional(t.String()),
    zone: t.Optional(t.String()),
    country: t.Optional(t.String()),
    isDead: t.Optional(t.Boolean()),
    A: t.Optional(t.String()),
    NS: t.Optional(t.String()),
    CNAME: t.Optional(t.String()),
    MX: t.Optional(t.String()),
    TXT: t.Optional(t.String()),
  }),
  get_tld_domain_itemParams: t.Object({ zone_id: t.String() }),
  get_tld_domain_itemQuery: t.Object({
    api_key: t.Optional(t.String()),
    date: t.Optional(t.String()),
    page: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 50 })),
    domain: t.Optional(t.String()),
    country: t.Optional(t.String()),
    isDead: t.Optional(t.Boolean()),
    A: t.Optional(t.String()),
    NS: t.Optional(t.String()),
    CNAME: t.Optional(t.String()),
    MX: t.Optional(t.String()),
    TXT: t.Optional(t.String()),
  }),
  getDomainsTldByZone_idDownloadParams: t.Object({ zone_id: t.String() }),
  getDomainsTldByZone_idDownloadQuery: t.Object({
    api_key: t.Optional(t.String()),
    date: t.Optional(t.String()),
  }),
  getDomainsTldByZone_idSearchParams: t.Object({ zone_id: t.String() }),
  getDomainsTldByZone_idSearchQuery: t.Object({
    api_key: t.Optional(t.String()),
    date: t.Optional(t.String()),
    page: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 50 })),
    domain: t.Optional(t.String()),
    country: t.Optional(t.String()),
    isDead: t.Optional(t.Boolean()),
    A: t.Optional(t.String()),
    NS: t.Optional(t.String()),
    CNAME: t.Optional(t.String()),
    MX: t.Optional(t.String()),
    TXT: t.Optional(t.String()),
  }),
  getDomainsUpdatesAddedQuery: t.Object({
    api_key: t.Optional(t.String()),
    date: t.Optional(t.String()),
    page: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 50 })),
  }),
  getDomainsUpdatesAddedDownloadQuery: t.Object({
    api_key: t.Optional(t.String()),
    date: t.Optional(t.String()),
  }),
  getDomainsUpdatesDeletedQuery: t.Object({
    api_key: t.Optional(t.String()),
    date: t.Optional(t.String()),
    page: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 50 })),
  }),
  getDomainsUpdatesDeletedDownloadQuery: t.Object({
    api_key: t.Optional(t.String()),
    date: t.Optional(t.String()),
  }),
  getDomainsUpdatesListQuery: t.Object({ api_key: t.Optional(t.String()) }),
} as const

export type DomainsModel = {
  [k in keyof typeof DomainsModel]: UnwrapSchema<(typeof DomainsModel)[k]>
}
