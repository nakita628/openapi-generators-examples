import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { CreateTaskRequestSchema } from '../components'

export const taskHandler = new Hono()
  .get(
    '/task',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_range: Schema.optionalKey(Schema.String),
          feed_type: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
          look_back_days: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
          schedule_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/task',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-ebay-c-marketplace-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        CreateTaskRequestSchema.annotate({ description: 'description not needed' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/task/:task_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/task/:task_id/download_input_file',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/task/:task_id/download_result_file',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/task/:task_id/upload_file',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String }))),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creationDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The file creation date. <br /><br /><b> Format: </b> UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ</code><p><b>For example:</b><p>Created on September 8, 2019</p><p><code>2019-09-08T00:00:00.000Z</code></p>',
            }),
          ),
          fileName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the file including its extension (for example, xml or csv) to be uploaded.',
            }),
          ),
          modificationDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The file modified date. <br /><br /><b> Format: </b> UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ</code><p><b>For example:</b><p>Created on September 9, 2019</p><p><code>2019-09-09T00:00:00.000Z</code></p>',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A content identifier. The only presently supported name is <code>file</code>.',
            }),
          ),
          parameters: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'The parameters you want associated with the file.',
            }),
          ),
          readDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The date you read the file. <br /><br /><b> Format: </b> UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ</code><p><b>For example:</b><p>Created on September 10, 2019</p><p><code>2019-09-10T00:00:00.000Z</code></p>',
            }),
          ),
          size: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The size of the file.' }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The file type. The only presently supported type is <code>form-data</code>.',
            }),
          ),
        }).annotate({ description: 'The metadata for the file.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
