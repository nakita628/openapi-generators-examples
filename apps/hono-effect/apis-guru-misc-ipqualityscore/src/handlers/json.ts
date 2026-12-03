import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const jsonHandler = new Hono()
  .get(
    '/json/email/:YOUR_API_KEY_HERE/:USER_EMAIL_HERE',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          YOUR_API_KEY_HERE: Schema.String.annotate({ jsonSchemaExamples: ['asd24#sdfs322#'] }),
          USER_EMAIL_HERE: Schema.String.annotate({ jsonSchemaExamples: ['example@example.com'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/json/phone/:YOUR_API_KEY_HERE/:USER_PHONE_HERE',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          YOUR_API_KEY_HERE: Schema.String.annotate({ jsonSchemaExamples: ['asd24#sdfs322#'] }),
          USER_PHONE_HERE: Schema.String.annotate({ jsonSchemaExamples: ['18007132618'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['UK'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/json/url/:YOUR_API_KEY_HERE/:URL_HERE',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          YOUR_API_KEY_HERE: Schema.String.annotate({ jsonSchemaExamples: ['asd24#sdfs322#'] }),
          URL_HERE: Schema.String.annotate({ jsonSchemaExamples: ['https%3A%2F%2Fgoogle.com'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
