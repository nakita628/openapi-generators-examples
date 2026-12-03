import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { WhatsAppReportsReqSchema } from '../components'

export const whatsappDetailRecordReportsHandler = new Hono()
  .get(
    '/whatsapp_detail_record_reports',
    tbValidator(
      'query',
      Type.Object({
        'page[number]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/whatsapp_detail_record_reports', tbValidator('json', WhatsAppReportsReqSchema), (c) => { throw new Error('Not implemented') })
  .get('/whatsapp_detail_record_reports/:id', (c) => { throw new Error('Not implemented') })
  .delete('/whatsapp_detail_record_reports/:id', (c) => { throw new Error('Not implemented') })
