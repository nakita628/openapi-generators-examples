import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        startDate: z.iso
          .date()
          .meta({ examples: ['2023-02-23'] })
          .exactOptional(),
        endDate: z.iso
          .date()
          .meta({ examples: ['2023-04-18'] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(30),
          )
          .default(10)
          .meta({ examples: [15] })
          .exactOptional(),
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
      z.object({ eventId: z.uuid().meta({ examples: ['dad4bce8-f5cb-4078-a211-995864315e39'] }) }),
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
      z.object({ eventId: z.uuid().meta({ examples: ['dad4bce8-f5cb-4078-a211-995864315e39'] }) }),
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
      z.object({ eventId: z.uuid().meta({ examples: ['dad4bce8-f5cb-4078-a211-995864315e39'] }) }),
    ),
    validator('json', SpecialEventFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
