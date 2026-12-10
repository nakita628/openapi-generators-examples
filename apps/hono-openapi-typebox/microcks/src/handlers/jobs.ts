import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ImportJobSchema, CounterSchema } from '../components'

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

export const jobsHandler = new Hono()
  .get(
    '/jobs',
    describeRoute({
      tags: ['job'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ImportJobSchema))),
            },
          },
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
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.Optional(Type.String()),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ImportJobSchema)) },
          },
          description: 'Created ImportJob',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      operationId: 'CreateImportJob',
      summary: 'Create ImportJob',
      description: 'Create a new ImportJob',
    }),
    validator('json', toStandardSchemaV1(ImportJobSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobs/:id',
    describeRoute({
      tags: ['job'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ImportJobSchema)) },
          },
          description: 'Found ImportJob',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Get ImportJob',
      description: 'Retrieve an ImportJob using its identifier',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/jobs/:id',
    describeRoute({
      tags: ['job'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ImportJobSchema)) },
          },
          description: 'Updated ImportJob',
        },
      },
      summary: 'Update ImportJob',
      description: 'Update an ImportJob',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(ImportJobSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/jobs/:id/activate',
    describeRoute({
      tags: ['job'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ImportJobSchema)) },
          },
          description: 'ImportJob is activated',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      operationId: 'ActivateImportJob',
      summary: 'Activate an ImportJob',
      description: 'Make an ImportJob active, so that it is executed',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/jobs/:id/start',
    describeRoute({
      tags: ['job'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ImportJobSchema)) },
          },
          description: 'Started ImportJob',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      operationId: 'StartImportJob',
      summary: 'Start an ImportJob',
      description: 'Starting an ImportJob forces it to immediatly import mock definitions',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/jobs/:id/stop',
    describeRoute({
      tags: ['job'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ImportJobSchema)) },
          },
          description: 'Stopped ImportJob',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      operationId: 'StopImportJob',
      summary: 'Stop an ImportJob',
      description:
        "Stopping an ImportJob desactivate it, so that it won't execute at next schedule",
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobs/count',
    describeRoute({
      tags: ['job'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CounterSchema)) } },
          description: 'Number of ImportJobs in datastore',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      operationId: 'GetImportJobCounter',
      summary: 'Get the ImportJobs counter',
    }),
    (c) => { throw new Error('Not implemented') },
  )
