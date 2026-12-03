import { t, type UnwrapSchema } from 'elysia'

export const DomainsModel = {
  getDomainsBySource_domains_languageByTarget_domains_languageParams: t.Object({
    source_domains_language: t.UnionEnum(['en', 'es', 'nso', 'zu', 'ur', 'de', 'pt'], {
      default: undefined,
    }),
    target_domains_language: t.UnionEnum(['es', 'nso', 'zu', 'ms', 'id', 'tn', 'ro', 'de', 'pt'], {
      default: undefined,
    }),
  }),
  getDomainsBySource_domains_languageByTarget_domains_languageHeaders: t.Object({
    app_id: t.String({ default: '5037d509' }),
    app_key: t.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' }),
  }),
  getDomainsBySource_domains_languageParams: t.Object({
    source_domains_language: t.UnionEnum(
      ['en', 'es', 'nso', 'zu', 'hi', 'sw', 'ur', 'de', 'pt', 'ta', 'gu'],
      { default: undefined },
    ),
  }),
  getDomainsBySource_domains_languageHeaders: t.Object({
    app_id: t.String({ default: '5037d509' }),
    app_key: t.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' }),
  }),
} as const

export type DomainsModel = {
  [k in keyof typeof DomainsModel]: UnwrapSchema<(typeof DomainsModel)[k]>
}
