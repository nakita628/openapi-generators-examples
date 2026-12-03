import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CreateBatchRequestSchema,
  BatchSchema,
  BatchListSchema,
  DeletedBatchSchema,
  BadRequestResponseResponse,
  UnauthorizedResponseResponse,
  ForbiddenResponseResponse,
  InternalServerErrorResponseResponse,
  NotFoundResponseResponse,
  ConflictResponseResponse,
} from '../components'

export const batchesHandler = new Hono()
  .get(
    '/batches',
    describeRoute({
      operationId: 'listBatches',
      summary: 'List batches',
      description: 'List batches for your team, ordered from newest to oldest.',
      tags: ['Batches'],
      responses: {
        '200': {
          description: 'OK',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(BatchListSchema) } },
        },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
    }),
    validator(
      'query',
      v.object({
        cursor: v.optional(
          v.pipe(v.string(), v.description('Pagination cursor from a previous response')),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '100',
          ),
          v.description(
            'Maximum number of batches to return per page. Defaults to 100 when omitted; there is no upper bound.',
          ),
          v.metadata({ default: 100 }),
        ),
        status: v.optional(
          v.pipe(
            v.literal('completed'),
            v.description(
              'Return only completed batches, ordered by expiry. Send it on every page request when paginating.',
            ),
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'exa-beta': v.pipe(
          v.literal('batches-2026-06-06'),
          v.description('Required beta token for the Batch API.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/batches',
    describeRoute({
      operationId: 'createBatch',
      summary: 'Create a batch',
      description:
        'Create a batch of requests to run asynchronously. Each request is dispatched to its target route and results are made available for download when the batch completes.',
      tags: ['Batches'],
      responses: {
        '200': {
          description: 'OK',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(BatchSchema) } },
        },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
    }),
    validator(
      'header',
      v.object({
        'exa-beta': v.pipe(
          v.literal('batches-2026-06-06'),
          v.description('Required beta token for the Batch API.'),
        ),
      }),
    ),
    validator('json', CreateBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/batches/:id',
    describeRoute({
      operationId: 'getBatch',
      summary: 'Get a batch',
      description: 'Retrieve a single batch by ID.',
      tags: ['Batches'],
      responses: {
        '200': {
          description: 'OK',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(BatchSchema) } },
        },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': NotFoundResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Batch ID.')) }),
    ),
    validator(
      'header',
      v.object({
        'exa-beta': v.pipe(
          v.literal('batches-2026-06-06'),
          v.description('Required beta token for the Batch API.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/batches/:id',
    describeRoute({
      operationId: 'deleteBatch',
      summary: 'Delete a batch',
      description: 'Soft-delete a batch in a terminal status.',
      tags: ['Batches'],
      responses: {
        '200': {
          description: 'OK',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(DeletedBatchSchema) } },
        },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': NotFoundResponseResponse,
        '409': ConflictResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Batch ID.')) }),
    ),
    validator(
      'header',
      v.object({
        'exa-beta': v.pipe(
          v.literal('batches-2026-06-06'),
          v.description('Required beta token for the Batch API.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/batches/:id/cancel',
    describeRoute({
      operationId: 'cancelBatch',
      summary: 'Cancel a batch',
      description:
        'Request cancellation of a batch. The batch stops scheduling new requests and drains in-flight work before settling to `cancelled`. Cancelling a batch that is already `cancelling` or `cancelled` is idempotent and returns the batch unchanged. A batch that has already reached a terminal status (`completed` or `expired`) cannot be cancelled and the request fails with a 409.',
      tags: ['Batches'],
      responses: {
        '200': {
          description: 'OK',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(BatchSchema) } },
        },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': NotFoundResponseResponse,
        '409': ConflictResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Batch ID.')) }),
    ),
    validator(
      'header',
      v.object({
        'exa-beta': v.pipe(
          v.literal('batches-2026-06-06'),
          v.description('Required beta token for the Batch API.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
