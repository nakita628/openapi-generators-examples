import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              toStandardSchemaV1(
                Type.Object({
                  mode: Type.Union([
                    Type.Literal('database'),
                    Type.Literal('file'),
                    Type.Literal('external'),
                  ]),
                  keys: Type.Array(
                    Type.Object({
                      kid: Type.Optional(Type.String()),
                      alg: Type.String(),
                      state: Type.Union([
                        Type.Literal('pending'),
                        Type.Literal('active'),
                        Type.Literal('retired'),
                        Type.Literal('published'),
                      ]),
                      source: Type.Union([
                        Type.Literal('signer'),
                        Type.Literal('database'),
                        Type.Literal('file'),
                        Type.Literal('publish_dir'),
                      ]),
                    }),
                  ),
                  signer: Type.Optional(
                    Type.Object(
                      {
                        last_refresh_success: Type.Optional(Type.String({ format: 'date-time' })),
                        last_refresh_error: Type.Optional(Type.String()),
                        breaker: Type.Union([
                          Type.Literal('closed'),
                          Type.Literal('open'),
                          Type.Literal('half_open'),
                        ]),
                        max_rps: Type.Number(),
                        current_rps: Type.Number(),
                        keys_from_store: Type.Optional(
                          Type.Boolean({
                            description:
                              'the keys served are those stored by the last accepted listing, the signer has not answered this server yet',
                          }),
                        ),
                        tls_files_error: Type.Optional(
                          Type.String({
                            description: 'why the mTLS files on disk are not the ones in use',
                          }),
                        ),
                      },
                      { description: 'set when an external signer is configured' },
                    ),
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
