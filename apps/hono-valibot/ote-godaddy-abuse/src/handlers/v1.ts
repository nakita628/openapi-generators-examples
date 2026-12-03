import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AbuseTicketCreateSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/abuse/tickets',
    sValidator(
      'query',
      v.object({
        type: v.optional(
          v.picklist([
            'A_RECORD',
            'CHILD_ABUSE',
            'CONTENT',
            'FRAUD_WIRE',
            'IP_BLOCK',
            'MALWARE',
            'NETWORK_ABUSE',
            'PHISHING',
            'SPAM',
          ]),
        ),
        closed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        sourceDomainOrIp: v.optional(v.string()),
        target: v.optional(v.string()),
        createdStart: v.optional(v.string()),
        createdEnd: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/abuse/tickets', sValidator('json', AbuseTicketCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/abuse/tickets/:ticketId',
    sValidator('param', v.object({ ticketId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
