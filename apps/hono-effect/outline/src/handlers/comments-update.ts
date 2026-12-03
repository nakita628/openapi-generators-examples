import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const commentsUpdateHandler = new Hono().post(
  '/comments.update',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()),
        data: Schema.optionalKey(
          Schema.Struct({}).annotate({ description: 'The body of the comment.' }),
        ),
        text: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 10000, {
              expected: 'a string of at most 10000 characters',
            }),
          ).annotate({
            description: 'The body of the comment in markdown.',
            jsonSchemaExamples: ['Sounds great'],
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
