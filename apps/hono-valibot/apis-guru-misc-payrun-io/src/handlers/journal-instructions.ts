import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const journalInstructionsHandler = new Hono()
  .get(
    '/JournalInstructions',
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/JournalInstructions',
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
