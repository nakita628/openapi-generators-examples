import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { WhatsAppReportsReqSchema } from '../components'

export const whatsappDetailRecordReportsHandler = new Hono()
  .get(
    '/whatsapp_detail_record_reports',
    sValidator(
      'query',
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/whatsapp_detail_record_reports', sValidator('json', WhatsAppReportsReqSchema), (c) => { throw new Error('Not implemented') })
  .get('/whatsapp_detail_record_reports/:id', (c) => { throw new Error('Not implemented') })
  .delete('/whatsapp_detail_record_reports/:id', (c) => { throw new Error('Not implemented') })
