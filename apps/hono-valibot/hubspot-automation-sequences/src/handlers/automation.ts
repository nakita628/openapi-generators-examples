import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PublicSequenceEnrollmentRequestSchema, PublicSequenceRequestSchema } from '../components'

export const automationHandler = new Hono()
  .get(
    '/automation/sequences/2026-09',
    sValidator(
      'query',
      v.object({
        userId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                examples: [null],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/sequences/2026-09/enrollments',
    sValidator('query', v.object({ userId: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    sValidator('json', PublicSequenceEnrollmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/sequences/2026-09/enrollments/contact/:contactId',
    sValidator(
      'param',
      v.object({ contactId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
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
      v.partial(
        v.object({
          after: v.pipe(v.string(), v.metadata({ examples: [null] })),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                examples: [null],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: [null] })),
        }),
      ),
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
    sValidator(
      'param',
      v.object({ sequenceId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automation/sequences/2026-09/serviceaccounts/sequences/:sequenceId',
    sValidator(
      'param',
      v.object({ sequenceId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator('json', PublicSequenceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automation/sequences/2026-09/serviceaccounts/sequences/:sequenceId',
    sValidator(
      'param',
      v.object({ sequenceId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          overrideActiveEnrollment: v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/sequences/2026-09/serviceaccounts/sequences/:sequenceId/performance',
    sValidator(
      'param',
      v.object({ sequenceId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator(
      'query',
      v.object({
        timelineInterval: v.pipe(v.optional(v.string(), 'WEEK'), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/sequences/2026-09/:sequenceId',
    sValidator(
      'param',
      v.object({ sequenceId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator('query', v.object({ userId: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    (c) => { throw new Error('Not implemented') },
  )
