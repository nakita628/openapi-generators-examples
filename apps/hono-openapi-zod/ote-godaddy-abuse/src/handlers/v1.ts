import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ ticketId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
