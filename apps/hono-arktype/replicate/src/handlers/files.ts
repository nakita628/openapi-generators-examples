import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const filesHandler = new Hono()
  .get('/files', (c) => { throw new Error('Not implemented') })
  .post(
    '/files',
    sValidator(
      'form',
      type({
        content: type('File').describe('The file content'),
        'filename?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The filename'),
        'metadata?': type({}).describe('User-provided metadata associated with the file'),
        'type?': type('string').describe('The content / MIME type for the file'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/files/:file_id', sValidator('param', type({ file_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/files/:file_id', sValidator('param', type({ file_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/files/:file_id/download',
    sValidator('param', type({ file_id: 'string' })),
    sValidator(
      'query',
      type({
        owner: 'string',
        expiry: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
