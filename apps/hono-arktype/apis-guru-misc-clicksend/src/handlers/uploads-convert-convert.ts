import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const uploadsConvertConvertHandler = new Hono().post(
  '/uploads?convert=:convert',
  sValidator(
    'json',
    type(
      type({
        content: type('string').describe('Your file contents encoded in `base64`.'),
        convert: type('string').describe('Conversion type: `fax`, `mms`, `csv` or `post`'),
      }),
    ).or(
      type({
        convert: type('string').describe('Conversion type: `fax`, `mms`, `csv` or `post`'),
        file: type('string').describe('Your file.'),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
