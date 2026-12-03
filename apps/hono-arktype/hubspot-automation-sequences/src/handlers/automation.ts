import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PublicSequenceEnrollmentRequestSchema, PublicSequenceRequestSchema } from '../components'

export const automationHandler = new Hono()
  .get(
    '/automation/sequences/2026-09',
    sValidator(
      'query',
      type({
        userId: 'string',
        'after?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/sequences/2026-09/enrollments',
    sValidator('query', type({ userId: 'string' })),
    sValidator('json', PublicSequenceEnrollmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/sequences/2026-09/enrollments/contact/:contactId',
    sValidator('param', type({ contactId: 'string' })),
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
      type({
        'after?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': 'string',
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
    sValidator('param', type({ sequenceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automation/sequences/2026-09/serviceaccounts/sequences/:sequenceId',
    sValidator('param', type({ sequenceId: 'string' })),
    sValidator('json', PublicSequenceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automation/sequences/2026-09/serviceaccounts/sequences/:sequenceId',
    sValidator('param', type({ sequenceId: 'string' })),
    sValidator(
      'query',
      type({
        'overrideActiveEnrollment?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/sequences/2026-09/serviceaccounts/sequences/:sequenceId/performance',
    sValidator('param', type({ sequenceId: 'string' })),
    sValidator('query', type({ 'timelineInterval?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/sequences/2026-09/:sequenceId',
    sValidator('param', type({ sequenceId: 'string' })),
    sValidator('query', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
