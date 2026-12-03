import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SendFaxRequestSchema } from '../components'

export const faxesHandler = new Hono()
  .get(
    '/faxes',
    sValidator(
      'query',
      z.object({
        'filter[created_at][gte]': z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-02-02T22:25:27.521992Z'] })
          .exactOptional(),
        'filter[created_at][gt]': z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-02-02T22:25:27.521992Z'] })
          .exactOptional(),
        'filter[created_at][lte]': z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-02-02T22:25:27.521992Z'] })
          .exactOptional(),
        'filter[created_at][lt]': z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-02-02T22:25:27.521992Z'] })
          .exactOptional(),
        'filter[direction][eq]': z
          .string()
          .meta({ examples: ['inbound'] })
          .exactOptional(),
        'filter[from][eq]': z
          .string()
          .meta({ examples: ['+13127367276'] })
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [2] })
          .exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [2] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/faxes',
    sValidator('json', SendFaxRequestSchema),
    sValidator(
      'form',
      z.object({
        connection_id: z
          .string()
          .meta({ description: 'The connection ID to send the fax with.', examples: ['234423'] }),
        contents: z
          .file()
          .meta({ description: 'The file you want to upload. The maximum allowed size is 20 MB.' }),
        from: z
          .string()
          .meta({
            description: 'The phone number, in E.164 format, the fax will be sent from.',
            examples: ['+13125790015'],
          }),
        quality: z
          .string()
          .default('high')
          .meta({
            description: 'The quality of the fax. Can be normal, high, very_high.',
            examples: ['high'],
          })
          .exactOptional(),
        store_media: z
          .stringbool()
          .default(false)
          .meta({ description: 'Should fax media be stored on temporary URL.' })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description: 'The phone number, in E.164 format, the fax will be sent to or SIP URI.',
            examples: ['+13127367276'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/faxes/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/faxes/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post('/faxes/:id/actions/refresh', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
