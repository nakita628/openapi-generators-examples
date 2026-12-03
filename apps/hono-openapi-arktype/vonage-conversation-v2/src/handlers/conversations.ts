import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AllEventsSchema, ConversationListSchema, MemberListSchema } from '../components'

export const conversationsHandler = new Hono()
  .get(
    '/conversations',
    describeRoute({
      description:
        "Please note that not all data is available in the list endpoint. Once \nyou've identified the conversation you need to work with, use the \n[GET /conversations/:id](#get-conversation) endpoint to fetch all of the conversation details\n",
      operationId: 'get-conversations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  '_embedded?': type({
                    'data?': type({
                      'conversations?': type(ConversationListSchema)
                        .array()
                        .describe('List of conversations matching the provided filter'),
                    }),
                  }),
                  '_links?': type({
                    'first?': type({ 'href?': 'string' }),
                    'next?': type({ 'href?': 'string' }),
                    'prev?': type({ 'href?': 'string' }),
                    'self?': type({ 'href?': 'string' }),
                  }),
                  'cursor?': type('string').describe('Current cursor'),
                  'page_size?': type('number.integer').describe(
                    'The number of results returned on this page.',
                  ),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List Conversations',
      tags: ['conversation'],
    }),
    validator(
      'query',
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'order?': "'asc' | 'desc'",
        'cursor?': 'string',
        'date_start?': 'string',
        'date_end?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id/events',
    describeRoute({
      operationId: 'get-events',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  '_embedded?': type({
                    'data?': type({
                      'events?': type(AllEventsSchema)
                        .array()
                        .describe('List of events matching the provided filter'),
                    }),
                  }),
                  '_links?': type({
                    'first?': type({ 'href?': 'string' }),
                    'next?': type({ 'href?': 'string' }),
                    'prev?': type({ 'href?': 'string' }),
                    'self?': type({ 'href?': 'string' }),
                  }),
                  'page_size?': type('number.integer').describe(
                    'The number of results returned on this page.',
                  ),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List Events',
      tags: ['event'],
    }),
    validator('param', type({ conversation_id: 'string' })),
    validator(
      'query',
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'order?': "'asc' | 'desc'",
        'cursor?': 'string',
        'start_id?': 'string',
        'end_id?': 'string',
        'event_type?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id/members',
    describeRoute({
      operationId: 'get-members',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  '_embedded?': type({
                    'data?': type({
                      'members?': type(MemberListSchema)
                        .array()
                        .describe('List of members matching the provided filter'),
                    }),
                  }),
                  '_links?': type({
                    'first?': type({ 'href?': 'string' }),
                    'next?': type({ 'href?': 'string' }),
                    'prev?': type({ 'href?': 'string' }),
                    'self?': type({ 'href?': 'string' }),
                  }),
                  'page_size?': type('number.integer').describe(
                    'The number of results returned on this page',
                  ),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List Members',
      tags: ['member'],
    }),
    validator('param', type({ conversation_id: 'string' })),
    validator(
      'query',
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'order?': "'asc' | 'desc'",
        'cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
