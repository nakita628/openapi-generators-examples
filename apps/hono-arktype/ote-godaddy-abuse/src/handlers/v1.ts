import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AbuseTicketCreateSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/abuse/tickets',
    sValidator(
      'query',
      type({
        'type?':
          "'A_RECORD' | 'CHILD_ABUSE' | 'CONTENT' | 'FRAUD_WIRE' | 'IP_BLOCK' | 'MALWARE' | 'NETWORK_ABUSE' | 'PHISHING' | 'SPAM'",
        'closed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sourceDomainOrIp?': 'string',
        'target?': 'string',
        'createdStart?': 'string',
        'createdEnd?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/abuse/tickets', sValidator('json', AbuseTicketCreateSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/abuse/tickets/:ticketId', sValidator('param', type({ ticketId: 'string' })), (c) => { throw new Error('Not implemented') })
