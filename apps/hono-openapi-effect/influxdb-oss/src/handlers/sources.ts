import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BucketsSchema,
  ErrorSchema,
  HealthCheckSchema,
  SourceSchema,
  SourcesSchema,
} from '../components'

export const sourcesHandler = new Hono()
  .get(
    '/sources',
    describeRoute({
      operationId: 'GetSources',
      tags: ['Sources'],
      summary: 'List all sources',
      responses: {
        '200': {
          description: 'A list of sources',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SourcesSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources',
    describeRoute({
      operationId: 'PostSources',
      tags: ['Sources'],
      summary: 'Create a source',
      responses: {
        '201': {
          description: 'Created Source',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SourceSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/:sourceID',
    describeRoute({
      operationId: 'GetSourcesID',
      tags: ['Sources'],
      summary: 'Retrieve a source',
      responses: {
        '200': {
          description: 'A source',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SourceSchema)) },
          },
        },
        '404': {
          description: 'Source not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sourceID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/:sourceID',
    describeRoute({
      operationId: 'DeleteSourcesID',
      tags: ['Sources'],
      summary: 'Delete a source',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          description: 'View not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sourceID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/:sourceID',
    describeRoute({
      operationId: 'PatchSourcesID',
      tags: ['Sources'],
      summary: 'Update a Source',
      responses: {
        '200': {
          description: 'Created Source',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SourceSchema)) },
          },
        },
        '404': {
          description: 'Source not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sourceID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/:sourceID/health',
    describeRoute({
      operationId: 'GetSourcesIDHealth',
      tags: ['Sources'],
      summary: 'Get the health of a source',
      responses: {
        '200': {
          description: 'The source is healthy',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HealthCheckSchema)) },
          },
        },
        '503': {
          description: 'The source is not healthy',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HealthCheckSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sourceID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/:sourceID/buckets',
    describeRoute({
      operationId: 'GetSourcesIDBuckets',
      tags: ['Sources', 'Buckets'],
      summary: 'Get buckets in a source',
      responses: {
        '200': {
          description: 'A source',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BucketsSchema)) },
          },
        },
        '404': {
          description: 'Source not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sourceID: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
