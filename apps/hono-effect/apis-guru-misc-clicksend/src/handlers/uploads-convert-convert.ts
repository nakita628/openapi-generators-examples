import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const uploadsConvertConvertHandler = new Hono().post(
  '/uploads?convert=:convert',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Union([
        Schema.Struct({
          content: Schema.String.annotate({
            description: 'Your file contents encoded in `base64`.',
          }),
          convert: Schema.String.annotate({
            description: 'Conversion type: `fax`, `mms`, `csv` or `post`',
          }),
        }).annotate({
          jsonSchemaExamples: [
            {
              content:
                'PGh0bWw+PGhlYWQ+PHN0eWxlIHR5cGU9InRleHQvY3NzIj5ib2R5IHsgZm9udC1mYW1pbHk6J0FyaWFsJzsgfTwvc3R5bGU+PHRpdGxlPkhpPC90aXRsZT48L2hlYWQ+PGJvZHk+PGgxPkhlbGxvIHRoZXJlPC9oMT48aDI+SG93IGFyZSB5b3UgdG9kYXk/PC9oMj48L2JvZHk+PC9odG1sPg==',
            },
          ],
        }),
        Schema.Struct({
          convert: Schema.String.annotate({
            description: 'Conversion type: `fax`, `mms`, `csv` or `post`',
          }),
          file: Schema.String.annotate({ description: 'Your file.' }),
        }),
      ]),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
