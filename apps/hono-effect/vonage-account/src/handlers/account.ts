import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  AccountSettingsRequestSchema,
  RegisterEmailRequestSchema,
  TopupRequestSchema,
} from '../components'

export const accountHandler = new Hono()
  .get(
    '/account/get-balance',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.annotate({ jsonSchemaExamples: ['abcd1234'] }),
          api_secret: Schema.String.annotate({ jsonSchemaExamples: ['ABCDEFGH01234abc'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/register-sender',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.annotate({ jsonSchemaExamples: ['abcd1234'] }),
          api_secret: Schema.String.annotate({ jsonSchemaExamples: ['ABCDEFGH01234abc'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RegisterEmailRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/settings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.annotate({ jsonSchemaExamples: ['abcd1234'] }),
          api_secret: Schema.String.annotate({ jsonSchemaExamples: ['ABCDEFGH01234abc'] }),
        }),
      ),
    ),
    sValidator('form', Schema.toStandardSchemaV1(AccountSettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/top-up',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.annotate({ jsonSchemaExamples: ['abcd1234'] }),
          api_secret: Schema.String.annotate({ jsonSchemaExamples: ['ABCDEFGH01234abc'] }),
        }),
      ),
    ),
    sValidator('form', Schema.toStandardSchemaV1(TopupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
