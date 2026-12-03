import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const apiHandler = new Hono().get(
  '/api/v1/sites/:site_id/env',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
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
          Schema.Literals(['builds', 'functions', 'runtime', 'post_processing']),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
