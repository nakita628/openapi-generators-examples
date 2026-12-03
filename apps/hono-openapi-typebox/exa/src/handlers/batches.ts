import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            'application/json': { schema: resolver(toStandardSchemaV1(BatchListSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(
            Type.String({ description: 'Pagination cursor from a previous response' }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          status: Type.Optional(
            Type.Literal('completed', {
              description:
                'Return only completed batches, ordered by expiry. Send it on every page request when paginating.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'exa-beta': Type.Literal('batches-2026-06-06', {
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BatchSchema)) } },
        },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'exa-beta': Type.Literal('batches-2026-06-06', {
            description: 'Required beta token for the Batch API.',
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateBatchRequestSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BatchSchema)) } },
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
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ minLength: 1, description: 'Batch ID.' }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'exa-beta': Type.Literal('batches-2026-06-06', {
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
            'application/json': { schema: resolver(toStandardSchemaV1(DeletedBatchSchema)) },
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
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ minLength: 1, description: 'Batch ID.' }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'exa-beta': Type.Literal('batches-2026-06-06', {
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BatchSchema)) } },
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
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ minLength: 1, description: 'Batch ID.' }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'exa-beta': Type.Literal('batches-2026-06-06', {
            description: 'Required beta token for the Batch API.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
