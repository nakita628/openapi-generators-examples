import { t, type UnwrapSchema } from 'elysia'

export const ProxyModel = {
  getProxyByAnyPathParams: t.Object({ anyPath: t.String() }),
  getProxyByAnyPathQuery: t.Object({ $ANY_QUERY_PARAMS: t.String() }),
  getProxyByAnyPathHeaders: t.Object({
    'connection-id': t.String(),
    'provider-config-key': t.String(),
    retries: t.Optional(t.String()),
    'retry-on': t.Optional(t.String()),
    'base-url-override': t.Optional(t.String()),
    decompress: t.Optional(t.String()),
    'nango-proxy-$any_header': t.Optional(t.String()),
  }),
  putProxyByAnyPathParams: t.Object({ anyPath: t.String() }),
  putProxyByAnyPathHeaders: t.Object({
    'connection-id': t.String(),
    'provider-config-key': t.String(),
    retries: t.Optional(t.String()),
    'base-url-override': t.Optional(t.String()),
    decompress: t.Optional(t.String()),
    'nango-proxy-$any_header': t.Optional(t.String()),
  }),
  putProxyByAnyPathBody: t.Object({ $ANY_BODY_PARAMS: t.Optional(t.String()) }),
  postProxyByAnyPathParams: t.Object({ anyPath: t.String() }),
  postProxyByAnyPathHeaders: t.Object({
    'connection-id': t.String(),
    'provider-config-key': t.String(),
    retries: t.Optional(t.String()),
    'base-url-override': t.Optional(t.String()),
    decompress: t.Optional(t.String()),
    'nango-proxy-$any_header': t.Optional(t.String()),
  }),
  postProxyByAnyPathBody: t.Object({ $ANY_BODY_PARAMS: t.Optional(t.String()) }),
  deleteProxyByAnyPathParams: t.Object({ anyPath: t.String() }),
  deleteProxyByAnyPathQuery: t.Object({ $ANY_QUERY_PARAMS: t.String() }),
  deleteProxyByAnyPathHeaders: t.Object({
    'connection-id': t.String(),
    'provider-config-key': t.String(),
    retries: t.Optional(t.String()),
    'base-url-override': t.Optional(t.String()),
    decompress: t.Optional(t.String()),
    'nango-proxy-$any_header': t.Optional(t.String()),
  }),
  patchProxyByAnyPathParams: t.Object({ anyPath: t.String() }),
  patchProxyByAnyPathHeaders: t.Object({
    'connection-id': t.String(),
    'provider-config-key': t.String(),
    retries: t.Optional(t.String()),
    'base-url-override': t.Optional(t.String()),
    decompress: t.Optional(t.String()),
    'nango-proxy-$any_header': t.Optional(t.String()),
  }),
  patchProxyByAnyPathBody: t.Object({ $ANY_BODY_PARAMS: t.Optional(t.String()) }),
} as const

export type ProxyModel = { [k in keyof typeof ProxyModel]: UnwrapSchema<(typeof ProxyModel)[k]> }
