import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          after: v.string(),
          before: v.string(),
        }),
      ),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          after: v.string(),
          before: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
