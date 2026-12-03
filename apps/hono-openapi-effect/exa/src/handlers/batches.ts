import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BatchListSchema)) },
          },
        },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'Pagination cursor from a previous response' }),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
            .annotate({
              description:
                'Maximum number of batches to return per page. Defaults to 100 when omitted; there is no upper bound.',
            }),
          status: Schema.optionalKey(
            Schema.Literal('completed').annotate({
              description:
                'Return only completed batches, ordered by expiry. Send it on every page request when paginating.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'exa-beta': Schema.Literal('batches-2026-06-06').annotate({
            description: 'Required beta token for the Batch API.',
          }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BatchSchema)) },
          },
        },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'exa-beta': Schema.Literal('batches-2026-06-06').annotate({
            description: 'Required beta token for the Batch API.',
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateBatchRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BatchSchema)) },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Batch ID.' }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'exa-beta': Schema.Literal('batches-2026-06-06').annotate({
            description: 'Required beta token for the Batch API.',
          }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeletedBatchSchema)) },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Batch ID.' }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'exa-beta': Schema.Literal('batches-2026-06-06').annotate({
            description: 'Required beta token for the Batch API.',
          }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BatchSchema)) },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Batch ID.' }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'exa-beta': Schema.Literal('batches-2026-06-06').annotate({
            description: 'Required beta token for the Batch API.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
