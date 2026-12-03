import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UpdateVerificationRequestSchema, VerificationRequestSchema } from '../components'

export const verificationHandler = new Hono()
  .get(
    '/verification',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(Schema.String),
          providerAccountId: Schema.optionalKey(Schema.String),
          verificationType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/verification',
    sValidator('json', Schema.toStandardSchemaV1(UpdateVerificationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verification',
    sValidator('json', Schema.toStandardSchemaV1(VerificationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
