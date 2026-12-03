import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  SiteSetupSchema,
  AccountAddMemberSetupSchema,
  AccountUpdateMemberSetupSchema,
} from '../components'

export const accountSlugHandler = new Hono()
  .get(
    '/:account_slug/sites',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_slug: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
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
  .post(
    '/:account_slug/sites',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_slug: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configure_dns: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SiteSetupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:account_slug/members',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:account_slug/members',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_slug: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AccountAddMemberSetupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:account_slug/members/:member_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_slug: Schema.String, member_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:account_slug/members/:member_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_slug: Schema.String, member_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AccountUpdateMemberSetupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:account_slug/members/:member_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_slug: Schema.String, member_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
