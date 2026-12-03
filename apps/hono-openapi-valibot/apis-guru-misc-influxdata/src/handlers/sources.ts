import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SourcesSchema) } },
          description: 'A list of sources',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all sources',
      tags: ['Sources'],
    }),
    validator('query', v.partial(v.object({ org: v.string() }))),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources',
    describeRoute({
      operationId: 'PostSources',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SourceSchema) } },
          description: 'Created Source',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Create a source',
      tags: ['Sources'],
    }),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', SourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/:sourceID',
    describeRoute({
      operationId: 'GetSourcesID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SourceSchema) } },
          description: 'A source',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Source not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve a source',
      tags: ['Sources'],
    }),
    validator('param', v.object({ sourceID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/:sourceID',
    describeRoute({
      operationId: 'DeleteSourcesID',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'View not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a source',
      tags: ['Sources'],
    }),
    validator('param', v.object({ sourceID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/:sourceID',
    describeRoute({
      operationId: 'PatchSourcesID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SourceSchema) } },
          description: 'Created Source',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Source not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Update a Source',
      tags: ['Sources'],
    }),
    validator('param', v.object({ sourceID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', SourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/:sourceID/buckets',
    describeRoute({
      operationId: 'GetSourcesIDBuckets',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BucketsSchema) } },
          description: 'A source',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Source not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Get buckets in a source',
      tags: ['Sources', 'Buckets'],
    }),
    validator('param', v.object({ sourceID: v.string() })),
    validator('query', v.partial(v.object({ org: v.string() }))),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/:sourceID/health',
    describeRoute({
      operationId: 'GetSourcesIDHealth',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HealthCheckSchema) } },
          description: 'The source is healthy',
        },
        '503': {
          content: { 'application/json': { schema: resolver(HealthCheckSchema) } },
          description: 'The source is not healthy',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Get the health of a source',
      tags: ['Sources'],
    }),
    validator('param', v.object({ sourceID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
