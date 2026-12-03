import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AbuseTicketSchema,
  AbuseTicketCreateSchema,
  AbuseTicketIdSchema,
  AbuseTicketListSchema,
  ErrorSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/abuse/tickets',
    describeRoute({
      operationId: 'getTickets',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(AbuseTicketListSchema) } },
          description: 'Success',
        },
        '401': {
          content: { '*/*': { schema: resolver(ErrorSchema) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { '*/*': { schema: resolver(ErrorSchema) } },
          description: 'Authenticated user is not allowed access',
        },
        '422': { content: { '*/*': { schema: resolver(ErrorSchema) } }, description: 'Error' },
      },
      summary: 'List all abuse tickets ids that match user provided filters',
      tags: ['v1'],
    }),
    validator(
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
  .post(
    '/v1/abuse/tickets',
    describeRoute({
      operationId: 'createTicket',
      responses: {
        '200': { description: 'No response was specified' },
        '201': {
          content: { '*/*': { schema: resolver(AbuseTicketIdSchema) } },
          description: 'Success',
        },
        '401': {
          content: { '*/*': { schema: resolver(ErrorSchema) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { '*/*': { schema: resolver(ErrorSchema) } },
          description: 'Authenticated user is not allowed access',
        },
        '422': { content: { '*/*': { schema: resolver(ErrorSchema) } }, description: 'Error' },
      },
      summary: 'Create a new abuse ticket',
      tags: ['v1'],
    }),
    validator('json', AbuseTicketCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/abuse/tickets/:ticketId',
    describeRoute({
      operationId: 'getTicketInfo',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(AbuseTicketSchema) } },
          description: 'Success',
        },
        '401': {
          content: { '*/*': { schema: resolver(ErrorSchema) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { '*/*': { schema: resolver(ErrorSchema) } },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: { '*/*': { schema: resolver(ErrorSchema) } },
          description: 'Invalid ticket id provided',
        },
      },
      summary: 'Return the abuse ticket data for a given ticket id',
      tags: ['v1'],
    }),
    validator('param', type({ ticketId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
