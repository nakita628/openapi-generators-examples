import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const trackingFieldsHandler = new Hono()
  .get('/tracking_fields', (c) => { throw new Error('Not implemented') })
  .post(
    '/tracking_fields',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field: Schema.optionalKey(
            Schema.String.annotate({ description: 'Label/ Name for the tracking field.' }),
          ),
          recommended_values: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Array of recommended values' }),
          ),
          required: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Tracking Field Required' }),
          ),
          visible: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Tracking Field Visible' }),
          ),
        }).annotate({ description: 'Tracking Field' }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field: Schema.optionalKey(
            Schema.String.annotate({ description: 'Label/ Name for the tracking field.' }),
          ),
          recommended_values: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ description: 'Array of recommended values' }),
          ),
          required: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Tracking Field Required' }),
          ),
          visible: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Tracking Field Visible' }),
          ),
        }).annotate({ description: 'Tracking Field' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tracking_fields/:fieldId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fieldId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tracking_fields/:fieldId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fieldId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tracking_fields/:fieldId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fieldId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field: Schema.optionalKey(
            Schema.String.annotate({ description: 'Label/ Name for the tracking field.' }),
          ),
          recommended_values: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Array of recommended values' }),
          ),
          required: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Tracking Field Required' }),
          ),
          visible: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Tracking Field Visible' }),
          ),
        }).annotate({ description: 'Tracking Field' }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field: Schema.optionalKey(
            Schema.String.annotate({ description: 'Label/ Name for the tracking field.' }),
          ),
          recommended_values: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ description: 'Array of recommended values' }),
          ),
          required: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Tracking Field Required' }),
          ),
          visible: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Tracking Field Visible' }),
          ),
        }).annotate({ description: 'Tracking Field' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
