import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { BatchSchema, ErrorSchema } from '../components'

export const batchesHandler = new Hono()
  .get(
    '/batches/:id',
    describeRoute({
      description: 'Returns a Batch',
      operationId: 'findBatchById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BatchSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve a Batch',
      tags: ['Batches'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/batches/:id',
    describeRoute({
      description: 'Deletes the Batch.',
      operationId: 'deleteBatch',
      responses: {
        '204': { description: 'no content' },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Delete the Batch',
      tags: ['Batches'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'query',
      z.object({ remove_associated_instances: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
