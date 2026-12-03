import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PublicSequenceEnrollmentRequestSchema, PublicSequenceRequestSchema } from '../components'

export const automationHandler = new Hono()
  .get(
    '/automation/sequences/2026-09',
    sValidator(
      'query',
      z.object({
        userId: z.string().meta({ examples: [null] }),
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/sequences/2026-09/enrollments',
    sValidator('query', z.object({ userId: z.string().meta({ examples: [null] }) })),
    sValidator('json', PublicSequenceEnrollmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/sequences/2026-09/enrollments/contact/:contactId',
    sValidator('param', z.object({ contactId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/sequences/2026-09/serviceaccounts/enrollments',
    sValidator('json', PublicSequenceEnrollmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/sequences/2026-09/serviceaccounts/sequences',
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/sequences/2026-09/serviceaccounts/sequences',
    sValidator('json', PublicSequenceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/sequences/2026-09/serviceaccounts/sequences/:sequenceId',
    sValidator('param', z.object({ sequenceId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automation/sequences/2026-09/serviceaccounts/sequences/:sequenceId',
    sValidator('param', z.object({ sequenceId: z.string().meta({ examples: [null] }) })),
    sValidator('json', PublicSequenceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automation/sequences/2026-09/serviceaccounts/sequences/:sequenceId',
    sValidator('param', z.object({ sequenceId: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        overrideActiveEnrollment: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/sequences/2026-09/serviceaccounts/sequences/:sequenceId/performance',
    sValidator('param', z.object({ sequenceId: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        timelineInterval: z
          .string()
          .default('WEEK')
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/sequences/2026-09/:sequenceId',
    sValidator('param', z.object({ sequenceId: z.string().meta({ examples: [null] }) })),
    sValidator('query', z.object({ userId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
