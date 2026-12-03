import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { WhatsAppReportsReqSchema } from '../components'

export const whatsappDetailRecordReportsHandler = new Hono()
  .get(
    '/whatsapp_detail_record_reports',
    sValidator(
      'query',
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/whatsapp_detail_record_reports', sValidator('json', WhatsAppReportsReqSchema), (c) => { throw new Error('Not implemented') })
  .get('/whatsapp_detail_record_reports/:id', (c) => { throw new Error('Not implemented') })
  .delete('/whatsapp_detail_record_reports/:id', (c) => { throw new Error('Not implemented') })
