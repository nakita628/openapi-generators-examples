import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { FaxSendRequestSchema } from '../components'

export const faxHandler = new Hono()
  .get('/fax/:fax_id', sValidator('param', z.object({ fax_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/fax/:fax_id', sValidator('param', z.object({ fax_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/fax/files/:fax_id', sValidator('param', z.object({ fax_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/fax/list',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fax/send',
    sValidator('json', FaxSendRequestSchema),
    sValidator(
      'form',
      z.object({
        recipient: z
          .string()
          .meta({
            description:
              'Recipient of the fax \nCan be a phone number in E.164 format or email address',
            examples: ['recipient@example.com'],
          }),
        sender: z
          .string()
          .meta({
            description: 'Fax Send From Sender (used only with fax number)',
            examples: ['sender@example.com'],
          })
          .exactOptional(),
        files: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file()),
          )
          .meta({
            description:
              'Use `files[]` to indicate the uploaded file(s) to fax\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          })
          .exactOptional(),
        file_urls: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'Use `file_urls[]` to have Dropbox Fax download the file(s) to fax\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          })
          .exactOptional(),
        test_mode: z
          .stringbool()
          .default(false)
          .meta({ description: 'API Test Mode Setting' })
          .exactOptional(),
        cover_page_to: z
          .string()
          .meta({
            description: 'Fax cover page recipient information',
            examples: ['Recipient Name'],
          })
          .exactOptional(),
        cover_page_from: z
          .string()
          .meta({ description: 'Fax cover page sender information', examples: ['Sender Name'] })
          .exactOptional(),
        cover_page_message: z
          .string()
          .meta({
            description: 'Fax Cover Page Message',
            examples: ['Please find the attached documents.'],
          })
          .exactOptional(),
        title: z
          .string()
          .meta({ description: 'Fax Title', examples: ['Fax Title'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
