import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ListContactsResponseSuccessSchema,
  CreateSegmentOptionsSchema,
  CreateSegmentResponseSuccessSchema,
  GetSegmentResponseSuccessSchema,
  UpdateSegmentOptionsSchema,
  UpdateSegmentResponseSuccessSchema,
  ListSegmentsResponseSuccessSchema,
  RemoveSegmentResponseSuccessSchema,
} from '../components'

export const segmentsHandler = new Hono()
  .get(
    '/segments',
    describeRoute({
      operationId: 'segments/list',
      tags: ['Segments'],
      summary: 'Retrieve a list of segments',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListSegmentsResponseSuccessSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/segments',
    describeRoute({
      operationId: 'segments/create',
      tags: ['Segments'],
      summary: 'Create a new segment',
      responses: {
        '201': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(CreateSegmentResponseSuccessSchema) } },
        },
      },
    }),
    validator('json', CreateSegmentOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/segments/:id',
    describeRoute({
      operationId: 'segments/get',
      tags: ['Segments'],
      summary: 'Retrieve a single segment',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(GetSegmentResponseSuccessSchema) } },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/segments/:id',
    describeRoute({
      operationId: 'segments/remove',
      tags: ['Segments'],
      summary: 'Remove an existing segment',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(RemoveSegmentResponseSuccessSchema) } },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/segments/:id',
    describeRoute({
      operationId: 'segments/update',
      tags: ['Segments'],
      summary: 'Update an existing segment',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(UpdateSegmentResponseSuccessSchema) } },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', UpdateSegmentOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/segments/:id/contacts',
    describeRoute({
      operationId: 'segments/list-contacts',
      tags: ['Segments'],
      summary: 'Retrieve a list of contacts in a segment',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListContactsResponseSuccessSchema) } },
        },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
