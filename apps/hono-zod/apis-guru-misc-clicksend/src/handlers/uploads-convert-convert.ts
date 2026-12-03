import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const uploadsConvertConvertHandler = new Hono().post(
  '/uploads?convert=:convert',
  sValidator(
    'json',
    z.union([
      z
        .object({
          content: z.string().meta({ description: 'Your file contents encoded in `base64`.' }),
          convert: z
            .string()
            .meta({ description: 'Conversion type: `fax`, `mms`, `csv` or `post`' }),
        })
        .meta({
          examples: [
            {
              content:
                'PGh0bWw+PGhlYWQ+PHN0eWxlIHR5cGU9InRleHQvY3NzIj5ib2R5IHsgZm9udC1mYW1pbHk6J0FyaWFsJzsgfTwvc3R5bGU+PHRpdGxlPkhpPC90aXRsZT48L2hlYWQ+PGJvZHk+PGgxPkhlbGxvIHRoZXJlPC9oMT48aDI+SG93IGFyZSB5b3UgdG9kYXk/PC9oMj48L2JvZHk+PC9odG1sPg==',
            },
          ],
        }),
      z.object({
        convert: z.string().meta({ description: 'Conversion type: `fax`, `mms`, `csv` or `post`' }),
        file: z.string().meta({ description: 'Your file.' }),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
