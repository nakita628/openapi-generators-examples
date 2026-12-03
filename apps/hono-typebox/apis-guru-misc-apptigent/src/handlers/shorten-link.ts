import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const shortenLinkHandler = new Hono().post(
  '/ShortenLink',
  tbValidator(
    'json',
    Type.Object(
      { source: Type.String({ description: 'String variable or text value' }) },
      {
        examples: [{ source: 'http://www.somewebsite.com/path1/path2?query1=value&query2=value' }],
      },
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
