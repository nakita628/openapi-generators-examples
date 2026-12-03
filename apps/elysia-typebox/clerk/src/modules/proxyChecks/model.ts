import { t, type UnwrapSchema } from 'elysia'

export const ProxyChecksModel = {
  VerifyDomainProxyBody: t.Object({
    domain_id: t.Optional(t.String({ description: 'The ID of the domain that will be updated.' })),
    proxy_url: t.Optional(
      t.String({
        description:
          'The full URL of the proxy which will forward requests to the Clerk Frontend API for this domain. e.g. https://example.com/__clerk',
      }),
    ),
  }),
} as const

export type ProxyChecksModel = {
  [k in keyof typeof ProxyChecksModel]: UnwrapSchema<(typeof ProxyChecksModel)[k]>
}
