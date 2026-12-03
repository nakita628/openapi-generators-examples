import { t, type UnwrapSchema } from 'elysia'

export const OidcModel = {
  getOidcSigningStatusResponse200: t.Object({
    mode: t.UnionEnum(['database', 'file', 'external'], { default: undefined }),
    keys: t.Array(
      t.Object({
        kid: t.Optional(t.String()),
        alg: t.String(),
        state: t.UnionEnum(['pending', 'active', 'retired', 'published'], { default: undefined }),
        source: t.UnionEnum(['signer', 'database', 'file', 'publish_dir'], { default: undefined }),
      }),
    ),
    signer: t.Optional(
      t.Object(
        {
          last_refresh_success: t.Optional(t.Date()),
          last_refresh_error: t.Optional(t.String()),
          breaker: t.UnionEnum(['closed', 'open', 'half_open'], { default: undefined }),
          max_rps: t.Number(),
          current_rps: t.Number(),
          keys_from_store: t.Optional(
            t.Boolean({
              description:
                'the keys served are those stored by the last accepted listing, the signer has not answered this server yet',
            }),
          ),
          tls_files_error: t.Optional(
            t.String({ description: 'why the mTLS files on disk are not the ones in use' }),
          ),
        },
        { description: 'set when an external signer is configured' },
      ),
    ),
  }),
} as const

export type OidcModel = { [k in keyof typeof OidcModel]: UnwrapSchema<(typeof OidcModel)[k]> }
