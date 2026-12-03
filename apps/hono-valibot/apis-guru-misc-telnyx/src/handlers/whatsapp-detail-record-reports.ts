import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { WhatsAppReportsReqSchema } from '../components'

export const whatsappDetailRecordReportsHandler = new Hono()
  .get(
    '/whatsapp_detail_record_reports',
    sValidator(
      'query',
      v.object({
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/whatsapp_detail_record_reports', sValidator('json', WhatsAppReportsReqSchema), (c) => { throw new Error('Not implemented') })
  .get('/whatsapp_detail_record_reports/:id', (c) => { throw new Error('Not implemented') })
  .delete('/whatsapp_detail_record_reports/:id', (c) => { throw new Error('Not implemented') })
