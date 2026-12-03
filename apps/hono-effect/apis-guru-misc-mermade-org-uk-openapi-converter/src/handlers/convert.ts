import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const convertHandler = new Hono()
  .get(
    '/convert',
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
    '/convert',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filename: Schema.optionalKey(
            Schema.String.annotate({ description: 'The file to upload and convert' }),
          ),
          source: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The text of a Swagger 2.0 definition to convert',
            }),
          ),
          validate: Schema.optionalKey(Schema.Literal('on')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
