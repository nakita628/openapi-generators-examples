import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ ticketId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
