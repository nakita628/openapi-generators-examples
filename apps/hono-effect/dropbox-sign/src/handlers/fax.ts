import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { FaxSendRequestSchema } from '../components'

export const faxHandler = new Hono()
  .get(
    '/fax/:fax_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fax_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/fax/:fax_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fax_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fax/files/:fax_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fax_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fax/list',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fax/send',
    sValidator('json', Schema.toStandardSchemaV1(FaxSendRequestSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipient: Schema.String.annotate({
            description:
              'Recipient of the fax \nCan be a phone number in E.164 format or email address',
            jsonSchemaExamples: ['recipient@example.com'],
          }),
          sender: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Fax Send From Sender (used only with fax number)',
              jsonSchemaExamples: ['sender@example.com'],
            }),
          ),
          files: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.instanceOf(File))),
            ).annotate({
              description:
                'Use `files[]` to indicate the uploaded file(s) to fax\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            }),
          ),
          file_urls: Schema.optionalKey(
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
            ).annotate({
              description:
                'Use `file_urls[]` to have Dropbox Fax download the file(s) to fax\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            }),
          ),
          test_mode: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ description: 'API Test Mode Setting' }),
          cover_page_to: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Fax cover page recipient information',
              jsonSchemaExamples: ['Recipient Name'],
            }),
          ),
          cover_page_from: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Fax cover page sender information',
              jsonSchemaExamples: ['Sender Name'],
            }),
          ),
          cover_page_message: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Fax Cover Page Message',
              jsonSchemaExamples: ['Please find the attached documents.'],
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'Fax Title', jsonSchemaExamples: ['Fax Title'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
