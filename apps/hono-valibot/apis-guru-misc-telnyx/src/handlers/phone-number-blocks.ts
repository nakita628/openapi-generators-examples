import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PhoneNumberBlocksJobDeletePhoneNumberBlockRequestSchema } from '../components'

export const phoneNumberBlocksHandler = new Hono()
  .get(
    '/phone_number_blocks/jobs',
    sValidator(
      'query',
      v.object({
        'filter[type]': v.optional(
          v.pipe(
            v.literal('delete_phone_number_block'),
            v.description('Identifies the type of the background job.'),
            v.metadata({ examples: ['delete_phone_number_block'] }),
          ),
        ),
        'filter[status]': v.optional(
          v.pipe(
            v.picklist(['pending', 'in_progress', 'completed', 'failed']),
            v.description('Identifies the status of the background job.'),
            v.metadata({ examples: ['in_progress'] }),
          ),
        ),
        'page[number]': v.pipe(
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
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        sort: v.optional(v.pipe(v.literal('created_at'), v.metadata({ examples: ['created_at'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone_number_blocks/jobs/delete_phone_number_block',
    sValidator('json', PhoneNumberBlocksJobDeletePhoneNumberBlockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_number_blocks/jobs/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
