import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { VoiceTranslateCreateJobRequestSchema } from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/jobs/voice/translate',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('signed_url'))),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VoiceTranslateCreateJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/jobs/voice/translate/:job_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['a74d88fb-ed2a-4943-a664-a4512398b994'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('signed_url'))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/quality-evaluations/:job_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: Schema.String.annotate({
            jsonSchemaExamples: ['04DE5AD98A02647D83285A36021911C6'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
