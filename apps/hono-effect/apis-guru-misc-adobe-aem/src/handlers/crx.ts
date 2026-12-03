import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const crxHandler = new Hono()
  .post(
    '/crx/explorer/ui/setpassword.jsp',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ old: Schema.String, plain: Schema.String, verify: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crx/packmgr/installstatus.jsp', (c) => { throw new Error('Not implemented') })
  .post(
    '/crx/packmgr/service.jsp',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ cmd: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crx/packmgr/service/.json/:path',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cmd: Schema.String,
          groupName: Schema.optionalKey(Schema.String),
          packageName: Schema.optionalKey(Schema.String),
          packageVersion: Schema.optionalKey(Schema.String),
          _charset_: Schema.optionalKey(Schema.String),
          force: Schema.optionalKey(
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
          recursive: Schema.optionalKey(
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
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({ package: Schema.optionalKey(Schema.instanceOf(File)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crx/packmgr/service/script.html', (c) => { throw new Error('Not implemented') })
  .post(
    '/crx/packmgr/update.jsp',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupName: Schema.String,
          packageName: Schema.String,
          version: Schema.String,
          path: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          _charset_: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crx/server/crx.default/jcr:root/.1.json', (c) => { throw new Error('Not implemented') })
