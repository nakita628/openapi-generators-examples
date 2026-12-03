import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  mode: Schema.Literals(['database', 'file', 'external']),
                  keys: Schema.Array(
                    Schema.Struct({
                      kid: Schema.optionalKey(Schema.String),
                      alg: Schema.String,
                      state: Schema.Literals(['pending', 'active', 'retired', 'published']),
                      source: Schema.Literals(['signer', 'database', 'file', 'publish_dir']),
                    }),
                  ),
                  signer: Schema.optionalKey(
                    Schema.Struct({
                      last_refresh_success: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      last_refresh_error: Schema.optionalKey(Schema.String),
                      breaker: Schema.Literals(['closed', 'open', 'half_open']),
                      max_rps: Schema.Number,
                      current_rps: Schema.Number,
                      keys_from_store: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'the keys served are those stored by the last accepted listing, the signer has not answered this server yet',
                        }),
                      ),
                      tls_files_error: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'why the mTLS files on disk are not the ones in use',
                        }),
                      ),
                    }).annotate({ description: 'set when an external signer is configured' }),
                  ),
                }),
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
