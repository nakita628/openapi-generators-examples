import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  SpecialEventFieldsSchema,
  SpecialEventSchema,
  SpecialEventCollectionSchema,
  BadRequestResponse,
  NotFoundResponse,
  UnauthorizedResponse,
} from '../components'

export const specialEventsHandler = new Hono()
  .get(
    '/special-events',
    describeRoute({
      summary: 'List special events',
      description: 'Return a list of upcoming special events at the museum.',
      operationId: 'listSpecialEvents',
      tags: ['Events'],
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(SpecialEventCollectionSchema),
              examples: {
                default_example: { $ref: '#/components/examples/ListSpecialEventsResponseExample' },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'query',
      v.object({
        startDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2023-02-23'] }),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2023-04-18'] }),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ examples: [2], default: 1 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 30 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(30),
            ),
            '10',
          ),
          v.metadata({ examples: [15], default: 10 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/special-events',
    describeRoute({
      summary: 'Create special events',
      description: 'Creates a new special event for the museum.',
      operationId: 'createSpecialEvent',
      tags: ['Events'],
      responses: {
        '201': {
          description: 'Created.',
          content: {
            'application/json': {
              schema: resolver(SpecialEventSchema),
              examples: {
                default_example: {
                  $ref: '#/components/examples/CreateSpecialEventResponseExample',
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('json', SpecialEventSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/special-events/:eventId',
    describeRoute({
      summary: 'Get special event',
      description: 'Get details about a special event.',
      operationId: 'getSpecialEvent',
      tags: ['Events'],
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(SpecialEventSchema),
              examples: {
                default_example: { $ref: '#/components/examples/GetSpecialEventResponseExample' },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      v.object({
        eventId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['dad4bce8-f5cb-4078-a211-995864315e39'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/special-events/:eventId',
    describeRoute({
      summary: 'Delete special event',
      description:
        'Delete a special event from the collection. Allows museum to cancel planned events.',
      operationId: 'deleteSpecialEvent',
      tags: ['Events'],
      responses: {
        '204': { description: 'Success - no content.' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      v.object({
        eventId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['dad4bce8-f5cb-4078-a211-995864315e39'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/special-events/:eventId',
    describeRoute({
      summary: 'Update special event',
      description: 'Update the details of a special event.',
      operationId: 'updateSpecialEvent',
      tags: ['Events'],
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(SpecialEventSchema),
              examples: {
                default_example: {
                  $ref: '#/components/examples/UpdateSpecialEventResponseExample',
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      v.object({
        eventId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['dad4bce8-f5cb-4078-a211-995864315e39'] }),
        ),
      }),
    ),
    validator('json', SpecialEventFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
