import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const systemHandler = new Hono()
  .get('/system', (c) => { throw new Error('Not implemented') })
  .get('/system/error_codes', (c) => { throw new Error('Not implemented') })
  .get('/system/feeds', (c) => { throw new Error('Not implemented') })
  .post(
    '/system/feeds',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flush: Schema.optionalKey(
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
          sync: Schema.optionalKey(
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/system/feeds/:feed',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ feed: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.String.check(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/system/feeds/:feed',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ feed: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/system/feeds/:feed/:group',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ feed: Schema.String, group: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.String.check(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/system/feeds/:feed/:group',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ feed: Schema.String, group: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/system/policy_spec', (c) => { throw new Error('Not implemented') })
  .get('/system/services', (c) => { throw new Error('Not implemented') })
  .get(
    '/system/services/:servicename',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ servicename: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/services/:servicename/:hostid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ servicename: Schema.String, hostid: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/system/services/:servicename/:hostid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ servicename: Schema.String, hostid: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/webhooks/:webhook_type/test',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhook_type: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          notification_type: Schema.Literals([
            'tag_update',
            'analysis_update',
            'vuln_update',
            'policy_eval',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('tag_update'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
