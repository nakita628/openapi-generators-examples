import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
