import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 30'),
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
    validator('param', type({ eventId: 'string.uuid' })),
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
    validator('param', type({ eventId: 'string.uuid' })),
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
    validator('param', type({ eventId: 'string.uuid' })),
    validator('json', SpecialEventFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
