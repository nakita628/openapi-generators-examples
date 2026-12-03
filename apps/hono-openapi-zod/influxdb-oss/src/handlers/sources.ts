import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(SourcesSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('query', z.object({ org: z.string().exactOptional() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(SourceSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', SourceSchema),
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
          content: { 'application/json': { schema: resolver(SourceSchema) } },
        },
        '404': {
          description: 'Source not found',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ sourceID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ sourceID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(SourceSchema) } },
        },
        '404': {
          description: 'Source not found',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ sourceID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', SourceSchema),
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
          content: { 'application/json': { schema: resolver(HealthCheckSchema) } },
        },
        '503': {
          description: 'The source is not healthy',
          content: { 'application/json': { schema: resolver(HealthCheckSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ sourceID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(BucketsSchema) } },
        },
        '404': {
          description: 'Source not found',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ sourceID: z.string() })),
    validator('query', z.object({ org: z.string().exactOptional() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
