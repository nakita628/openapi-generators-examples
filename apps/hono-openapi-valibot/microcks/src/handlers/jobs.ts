import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ImportJobSchema, CounterSchema } from '../components'

export const jobsHandler = new Hono()
  .get(
    '/jobs',
    describeRoute({
      tags: ['job'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ImportJobSchema)) } },
          description: 'List of found ImportJobs',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      operationId: 'GetImportJobs',
      summary: 'Get ImportJobs',
      description: 'Retrieve a list of ImportJobs',
    }),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          name: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/jobs',
    describeRoute({
      tags: ['job'],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ImportJobSchema) } },
          description: 'Created ImportJob',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      operationId: 'CreateImportJob',
      summary: 'Create ImportJob',
      description: 'Create a new ImportJob',
    }),
    validator('json', ImportJobSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobs/:id',
    describeRoute({
      tags: ['job'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ImportJobSchema) } },
          description: 'Found ImportJob',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Get ImportJob',
      description: 'Retrieve an ImportJob using its identifier',
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/jobs/:id',
    describeRoute({
      tags: ['job'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ImportJobSchema) } },
          description: 'Updated ImportJob',
        },
      },
      summary: 'Update ImportJob',
      description: 'Update an ImportJob',
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', ImportJobSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/jobs/:id',
    describeRoute({
      tags: ['job'],
      responses: {
        '200': { content: { 'application/json': {} }, description: 'ImportJob deleted' },
      },
      security: [{ 'jwt-bearer': ['admin'] }],
      operationId: 'DeleteImportJob',
      summary: 'Delete ImportJob',
      description: 'Delete an ImportJob',
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/jobs/:id/activate',
    describeRoute({
      tags: ['job'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ImportJobSchema) } },
          description: 'ImportJob is activated',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      operationId: 'ActivateImportJob',
      summary: 'Activate an ImportJob',
      description: 'Make an ImportJob active, so that it is executed',
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/jobs/:id/start',
    describeRoute({
      tags: ['job'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ImportJobSchema) } },
          description: 'Started ImportJob',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      operationId: 'StartImportJob',
      summary: 'Start an ImportJob',
      description: 'Starting an ImportJob forces it to immediatly import mock definitions',
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/jobs/:id/stop',
    describeRoute({
      tags: ['job'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ImportJobSchema) } },
          description: 'Stopped ImportJob',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      operationId: 'StopImportJob',
      summary: 'Stop an ImportJob',
      description:
        "Stopping an ImportJob desactivate it, so that it won't execute at next schedule",
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobs/count',
    describeRoute({
      tags: ['job'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CounterSchema) } },
          description: 'Number of ImportJobs in datastore',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      operationId: 'GetImportJobCounter',
      summary: 'Get the ImportJobs counter',
    }),
    (c) => { throw new Error('Not implemented') },
  )
