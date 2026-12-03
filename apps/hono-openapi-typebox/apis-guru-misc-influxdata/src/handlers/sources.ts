import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BucketsSchema,
  ErrorSchema,
  HealthCheckSchema,
  SourceSchema,
  SourcesSchema,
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

export const sourcesHandler = new Hono()
  .get(
    '/sources',
    describeRoute({
      operationId: 'GetSources',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SourcesSchema)) } },
          description: 'A list of sources',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all sources',
      tags: ['Sources'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ org: Type.Optional(Type.String()) }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources',
    describeRoute({
      operationId: 'PostSources',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SourceSchema)) } },
          description: 'Created Source',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Create a source',
      tags: ['Sources'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(SourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/:sourceID',
    describeRoute({
      operationId: 'GetSourcesID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SourceSchema)) } },
          description: 'A source',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Source not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve a source',
      tags: ['Sources'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sourceID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/:sourceID',
    describeRoute({
      operationId: 'DeleteSourcesID',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'View not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a source',
      tags: ['Sources'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sourceID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/:sourceID',
    describeRoute({
      operationId: 'PatchSourcesID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SourceSchema)) } },
          description: 'Created Source',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Source not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Update a Source',
      tags: ['Sources'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sourceID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(SourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/:sourceID/buckets',
    describeRoute({
      operationId: 'GetSourcesIDBuckets',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BucketsSchema)) } },
          description: 'A source',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Source not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Get buckets in a source',
      tags: ['Sources', 'Buckets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sourceID: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ org: Type.Optional(Type.String()) }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/:sourceID/health',
    describeRoute({
      operationId: 'GetSourcesIDHealth',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HealthCheckSchema)) },
          },
          description: 'The source is healthy',
        },
        '503': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HealthCheckSchema)) },
          },
          description: 'The source is not healthy',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Get the health of a source',
      tags: ['Sources'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sourceID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
