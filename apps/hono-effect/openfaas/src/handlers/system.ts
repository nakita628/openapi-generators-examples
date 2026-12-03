import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  PrometheusAlertSchema,
  FunctionDeploymentSchema,
  DeleteFunctionRequestSchema,
  ScaleServiceRequestSchema,
  SecretDescriptionSchema,
  SecretSchema,
} from '../components'

export const systemHandler = new Hono()
  .get('/system/info', (c) => { throw new Error('Not implemented') })
  .post(
    '/system/alert',
    sValidator('json', Schema.toStandardSchemaV1(PrometheusAlertSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/system/functions', (c) => { throw new Error('Not implemented') })
  .put(
    '/system/functions',
    sValidator('json', Schema.toStandardSchemaV1(FunctionDeploymentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/functions',
    sValidator('json', Schema.toStandardSchemaV1(FunctionDeploymentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/system/functions',
    sValidator('json', Schema.toStandardSchemaV1(DeleteFunctionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/scale-function/:functionName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ functionName: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ScaleServiceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/function/:functionName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ functionName: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/system/secrets', (c) => { throw new Error('Not implemented') })
  .put('/system/secrets', sValidator('json', Schema.toStandardSchemaV1(SecretSchema)), (c) => { throw new Error('Not implemented') })
  .post('/system/secrets', sValidator('json', Schema.toStandardSchemaV1(SecretSchema)), (c) => { throw new Error('Not implemented') })
  .delete(
    '/system/secrets',
    sValidator('json', Schema.toStandardSchemaV1(SecretDescriptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/logs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          namespace: Schema.optionalKey(Schema.String),
          instance: Schema.optionalKey(Schema.String),
          tail: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          follow: Schema.optionalKey(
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
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/system/namespaces', (c) => { throw new Error('Not implemented') })
