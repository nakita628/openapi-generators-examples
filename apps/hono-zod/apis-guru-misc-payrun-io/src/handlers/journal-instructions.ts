import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const journalInstructionsHandler = new Hono()
  .get(
    '/JournalInstructions',
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/JournalInstructions',
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
