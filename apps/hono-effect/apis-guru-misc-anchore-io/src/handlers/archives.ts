import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { AnalysisArchiveTransitionRuleSchema, ImageAnalysisReferencesSchema } from '../components'

export const archivesHandler = new Hono()
  .get('/archives', (c) => { throw new Error('Not implemented') })
  .get('/archives/images', (c) => { throw new Error('Not implemented') })
  .post(
    '/archives/images',
    sValidator('json', Schema.toStandardSchemaV1(ImageAnalysisReferencesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/archives/images/:imageDigest',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ imageDigest: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/archives/images/:imageDigest',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ imageDigest: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/archives/rules',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          system_global: Schema.optionalKey(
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
  .post(
    '/archives/rules',
    sValidator('json', Schema.toStandardSchemaV1(AnalysisArchiveTransitionRuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/archives/rules/:ruleId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ruleId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/archives/rules/:ruleId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ruleId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
