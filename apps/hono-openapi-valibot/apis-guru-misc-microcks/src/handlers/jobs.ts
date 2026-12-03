import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CounterSchema, ImportJobSchema } from '../components'

export const jobsHandler = new Hono()
  .get(
    '/jobs',
    describeRoute({
      description: 'Retrieve a list of ImportJobs',
      operationId: 'GetImportJobs',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ImportJobSchema)) } },
          description: 'List of found ImportJobs',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Get ImportJobs',
      tags: ['job'],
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
      description: 'Create a new ImportJob',
      operationId: 'CreateImportJob',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ImportJobSchema) } },
          description: 'Created ImportJob',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Create ImportJob',
      tags: ['job'],
    }),
    validator('json', ImportJobSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobs/count',
    describeRoute({
      operationId: 'GetImportJobCounter',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CounterSchema) } },
          description: 'Number of ImportJobs in datastore',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Get the ImportJobs counter',
      tags: ['job'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobs/:id',
    describeRoute({
      description: 'Retrieve an ImportJob using its identifier',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ImportJobSchema) } },
          description: 'Found ImportJob',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Get ImportJob',
      tags: ['job'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/jobs/:id',
    describeRoute({
      description: 'Update an ImportJob',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ImportJobSchema) } },
          description: 'Updated ImportJob',
        },
      },
      summary: 'Update ImportJob',
      tags: ['job'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', ImportJobSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/jobs/:id',
    describeRoute({
      description: 'Delete an ImportJob',
      operationId: 'DeleteImportJob',
      responses: {
        '200': { content: { 'application/json': {} }, description: 'ImportJob deleted' },
      },
      security: [{ 'jwt-bearer': ['admin'] }],
      summary: 'Delete ImportJob',
      tags: ['job'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/jobs/:id/activate',
    describeRoute({
      description: 'Make an ImportJob active, so that it is executed',
      operationId: 'ActivateImportJob',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ImportJobSchema) } },
          description: 'ImportJob is activated',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Activate an ImportJob',
      tags: ['job'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/jobs/:id/start',
    describeRoute({
      description: 'Starting an ImportJob forces it to immediatly import mock definitions',
      operationId: 'StartImportJob',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ImportJobSchema) } },
          description: 'Started ImportJob',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Start an ImportJob',
      tags: ['job'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/jobs/:id/stop',
    describeRoute({
      description:
        "Stopping an ImportJob desactivate it, so that it won't execute at next schedule",
      operationId: 'StopImportJob',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ImportJobSchema) } },
          description: 'Stopped ImportJob',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Stop an ImportJob',
      tags: ['job'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
