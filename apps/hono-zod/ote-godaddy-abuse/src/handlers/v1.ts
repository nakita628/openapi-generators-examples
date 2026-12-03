import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AbuseTicketCreateSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/abuse/tickets',
    sValidator(
      'query',
      z.object({
        type: z
          .enum([
            'A_RECORD',
            'CHILD_ABUSE',
            'CONTENT',
            'FRAUD_WIRE',
            'IP_BLOCK',
            'MALWARE',
            'NETWORK_ABUSE',
            'PHISHING',
            'SPAM',
          ])
          .exactOptional(),
        closed: z.stringbool().default(false).exactOptional(),
        sourceDomainOrIp: z.string().exactOptional(),
        target: z.string().exactOptional(),
        createdStart: z.string().exactOptional(),
        createdEnd: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/abuse/tickets', sValidator('json', AbuseTicketCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/abuse/tickets/:ticketId',
    sValidator('param', z.object({ ticketId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
