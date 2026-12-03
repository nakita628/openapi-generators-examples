import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const oidcHandler = new Hono().get(
  '/oidc/signing_status',
  describeRoute({
    summary: 'what signs OIDC tokens and the keys the JWKS serves (ee only, superadmin)',
    operationId: 'getOidcSigningStatus',
    tags: ['oidc'],
    responses: {
      '200': {
        description: 'OIDC signing status',
        content: {
          'application/json': {
            schema: resolver(
              type({
                mode: "'database' | 'file' | 'external'",
                keys: type(
                  type({
                    'kid?': 'string',
                    alg: 'string',
                    state: "'pending' | 'active' | 'retired' | 'published'",
                    source: "'signer' | 'database' | 'file' | 'publish_dir'",
                  }),
                ).array(),
                'signer?': type({
                  'last_refresh_success?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                  'last_refresh_error?': 'string',
                  breaker: "'closed' | 'open' | 'half_open'",
                  max_rps: 'number',
                  current_rps: 'number',
                  'keys_from_store?': type('boolean').describe(
                    'the keys served are those stored by the last accepted listing, the signer has not answered this server yet',
                  ),
                  'tls_files_error?': type('string').describe(
                    'why the mTLS files on disk are not the ones in use',
                  ),
                }).describe('set when an external signer is configured'),
              }),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
