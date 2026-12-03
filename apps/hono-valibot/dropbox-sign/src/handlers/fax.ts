import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { FaxSendRequestSchema } from '../components'

export const faxHandler = new Hono()
  .get('/fax/:fax_id', sValidator('param', v.object({ fax_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/fax/:fax_id', sValidator('param', v.object({ fax_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/fax/files/:fax_id', sValidator('param', v.object({ fax_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/fax/list',
    sValidator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fax/send',
    sValidator('json', FaxSendRequestSchema),
    sValidator(
      'form',
      v.object({
        recipient: v.pipe(
          v.string(),
          v.description(
            'Recipient of the fax \nCan be a phone number in E.164 format or email address',
          ),
          v.metadata({ examples: ['recipient@example.com'] }),
        ),
        sender: v.optional(
          v.pipe(
            v.string(),
            v.description('Fax Send From Sender (used only with fax number)'),
            v.metadata({ examples: ['sender@example.com'] }),
          ),
        ),
        files: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.file()),
            ),
            v.description(
              'Use `files[]` to indicate the uploaded file(s) to fax\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            ),
          ),
        ),
        file_urls: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description(
              'Use `file_urls[]` to have Dropbox Fax download the file(s) to fax\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            ),
          ),
        ),
        test_mode: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('API Test Mode Setting'),
        ),
        cover_page_to: v.optional(
          v.pipe(
            v.string(),
            v.description('Fax cover page recipient information'),
            v.metadata({ examples: ['Recipient Name'] }),
          ),
        ),
        cover_page_from: v.optional(
          v.pipe(
            v.string(),
            v.description('Fax cover page sender information'),
            v.metadata({ examples: ['Sender Name'] }),
          ),
        ),
        cover_page_message: v.optional(
          v.pipe(
            v.string(),
            v.description('Fax Cover Page Message'),
            v.metadata({ examples: ['Please find the attached documents.'] }),
          ),
        ),
        title: v.optional(
          v.pipe(v.string(), v.description('Fax Title'), v.metadata({ examples: ['Fax Title'] })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
