import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const uploadsConvertConvertHandler = new Hono().post(
  '/uploads?convert=:convert',
  tbValidator(
    'json',
    Type.Union([
      Type.Object(
        {
          content: Type.String({ description: 'Your file contents encoded in `base64`.' }),
          convert: Type.String({ description: 'Conversion type: `fax`, `mms`, `csv` or `post`' }),
        },
        {
          examples: [
            {
              content:
                'PGh0bWw+PGhlYWQ+PHN0eWxlIHR5cGU9InRleHQvY3NzIj5ib2R5IHsgZm9udC1mYW1pbHk6J0FyaWFsJzsgfTwvc3R5bGU+PHRpdGxlPkhpPC90aXRsZT48L2hlYWQ+PGJvZHk+PGgxPkhlbGxvIHRoZXJlPC9oMT48aDI+SG93IGFyZSB5b3UgdG9kYXk/PC9oMj48L2JvZHk+PC9odG1sPg==',
            },
          ],
        },
      ),
      Type.Object({
        convert: Type.String({ description: 'Conversion type: `fax`, `mms`, `csv` or `post`' }),
        file: Type.String({ description: 'Your file.' }),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
