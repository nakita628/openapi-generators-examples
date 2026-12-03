import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SchemasVersionPredictionRequestSchema } from '../components'

export const predictionsHandler = new Hono()
  .get(
    '/predictions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          created_after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2025-01-01T00:00:00Z'] }),
          ),
          created_before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2025-02-01T00:00:00Z'] }),
          ),
          source: Schema.optionalKey(Schema.Literal('web')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/predictions',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prefer: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^wait(=([1-9]|[1-9][0-9]|60))?$/)).annotate({
              jsonSchemaExamples: ['wait=5'],
            }),
          ),
          'cancel-after': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['5m'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SchemasVersionPredictionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/predictions/:prediction_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ prediction_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/predictions/:prediction_id/cancel',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ prediction_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
