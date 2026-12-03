import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'cursor?': type('string').describe('Pagination cursor from a previous response'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1')
          .describe(
            'Maximum number of batches to return per page. Defaults to 100 when omitted; there is no upper bound.',
          ),
        'status?': type("'completed'").describe(
          'Return only completed batches, ordered by expiry. Send it on every page request when paginating.',
        ),
      }),
    ),
    validator(
      'header',
      type({
        'exa-beta': type("'batches-2026-06-06'").describe('Required beta token for the Batch API.'),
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
      type({
        'exa-beta': type("'batches-2026-06-06'").describe('Required beta token for the Batch API.'),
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
      type({
        id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Batch ID.'),
      }),
    ),
    validator(
      'header',
      type({
        'exa-beta': type("'batches-2026-06-06'").describe('Required beta token for the Batch API.'),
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
      type({
        id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Batch ID.'),
      }),
    ),
    validator(
      'header',
      type({
        'exa-beta': type("'batches-2026-06-06'").describe('Required beta token for the Batch API.'),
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
      type({
        id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Batch ID.'),
      }),
    ),
    validator(
      'header',
      type({
        'exa-beta': type("'batches-2026-06-06'").describe('Required beta token for the Batch API.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
