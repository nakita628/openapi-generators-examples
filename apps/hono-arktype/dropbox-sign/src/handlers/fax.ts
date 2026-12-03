import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { FaxSendRequestSchema } from '../components'

export const faxHandler = new Hono()
  .get('/fax/:fax_id', sValidator('param', type({ fax_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/fax/:fax_id', sValidator('param', type({ fax_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/fax/files/:fax_id', sValidator('param', type({ fax_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/fax/list',
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fax/send',
    sValidator('json', FaxSendRequestSchema),
    sValidator(
      'form',
      type({
        recipient: type('string').describe(
          'Recipient of the fax \nCan be a phone number in E.164 format or email address',
        ),
        'sender?': type('string').describe('Fax Send From Sender (used only with fax number)'),
        'files?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('File[]')
          .describe(
            'Use `files[]` to indicate the uploaded file(s) to fax\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          ),
        'file_urls?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe(
            'Use `file_urls[]` to have Dropbox Fax download the file(s) to fax\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          ),
        'test_mode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('API Test Mode Setting'),
        'cover_page_to?': type('string').describe('Fax cover page recipient information'),
        'cover_page_from?': type('string').describe('Fax cover page sender information'),
        'cover_page_message?': type('string').describe('Fax Cover Page Message'),
        'title?': type('string').describe('Fax Title'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
