import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  APIErrorSchema,
  CreateSegmentRequestSchema,
  CreateSegmentResponseSchema,
  DeleteSegmentResponseSchema,
  QuerySegmentsResponseSchema,
  UpdateSegmentRequestSchema,
  UpdateSegmentResponseSchema,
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

export const segmentsHandler = new Hono()
  .get(
    '/segments',
    describeRoute({
      description: 'Query segments',
      operationId: 'QuerySegments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(QuerySegmentsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Query segments',
      tags: ['Campaigns'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/segments',
    describeRoute({
      description: 'Create a segment',
      operationId: 'CreateSegment',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateSegmentResponseSchema)),
            },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Create segment',
      tags: ['Campaigns'],
    }),
    validator('json', toStandardSchemaV1(CreateSegmentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/segments/:id',
    describeRoute({
      description: 'Update an existing segment',
      operationId: 'UpdateSegment',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateSegmentResponseSchema)),
            },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Update segment',
      tags: ['Campaigns'],
    }),
    validator('json', toStandardSchemaV1(UpdateSegmentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/segments/:id',
    describeRoute({
      description: 'Delete a segment',
      operationId: 'DeleteSegment',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteSegmentResponseSchema)),
            },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Delete segment',
      tags: ['Campaigns'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
