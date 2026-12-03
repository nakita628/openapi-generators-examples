import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const journalInstructionHandler = new Hono()
  .get(
    '/JournalInstruction/:JournalInstructionId',
    sValidator('param', v.object({ JournalInstructionId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/JournalInstruction/:JournalInstructionId',
    sValidator('param', v.object({ JournalInstructionId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/JournalInstruction/:JournalInstructionId',
    sValidator('param', v.object({ JournalInstructionId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
