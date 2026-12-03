import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const validateHandler = new Hono()
  .get(
    '/validate',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/validate',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filename: Schema.optionalKey(
            Schema.String.annotate({ description: 'The file to upload and validate' }),
          ),
          source: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The text of an OpenAPI 3.0.x definition to validate',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
