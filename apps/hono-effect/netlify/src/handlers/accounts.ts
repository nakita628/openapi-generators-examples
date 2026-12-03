import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { EnvVarValueSchema, AccountSetupSchema, AccountUpdateSetupSchema } from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts/:account_id/env',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context_name: Schema.optionalKey(
            Schema.Literals([
              'all',
              'dev',
              'dev-server',
              'branch-deploy',
              'deploy-preview',
              'production',
            ]),
          ),
          scope: Schema.optionalKey(
            Schema.Literals(['builds', 'functions', 'runtime', 'post-processing']),
          ),
          site_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:account_id/env',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            key: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The existing or new name of the key, if you wish to rename it (case-sensitive)',
              }),
            ),
            scopes: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['builds', 'functions', 'runtime', 'post-processing']),
              ).annotate({
                description:
                  'The scopes that this environment variable is set to (Pro plans and above)',
              }),
            ),
            values: Schema.optionalKey(Schema.Array(EnvVarValueSchema)),
            is_secret: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
              }),
            ),
          }),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account_id/env/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String, key: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:account_id/env/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String, key: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The existing or new name of the key, if you wish to rename it (case-sensitive)',
            }),
          ),
          scopes: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['builds', 'functions', 'runtime', 'post-processing']),
            ).annotate({
              description:
                'The scopes that this environment variable is set to (Pro plans and above)',
            }),
          ),
          values: Schema.optionalKey(Schema.Array(EnvVarValueSchema)),
          is_secret: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:account_id/env/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String, key: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:account_id/env/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String, key: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context: Schema.optionalKey(
            Schema.Literals([
              'all',
              'dev',
              'dev-server',
              'branch-deploy',
              'deploy-preview',
              'production',
              'branch',
            ]).annotate({
              description:
                'The deploy context in which this value will be used. `dev` refers to local development when running `netlify dev`. `branch` must be provided with a value in `context_parameter`.',
            }),
          ),
          context_parameter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An additional parameter for custom branches. Currently, this is used for providing a branch name when `context=branch`.',
            }),
          ),
          value: Schema.optionalKey(
            Schema.String.annotate({ description: "The environment variable's unencrypted value" }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:account_id/env/:key/value/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, id: Schema.String, key: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/accounts/types', (c) => { throw new Error('Not implemented') })
  .get('/accounts', (c) => { throw new Error('Not implemented') })
  .post('/accounts', sValidator('json', Schema.toStandardSchemaV1(AccountSetupSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/accounts/:account_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:account_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AccountUpdateSetupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:account_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account_id/audit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          log_type: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account_id/ai-gateway/token',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
