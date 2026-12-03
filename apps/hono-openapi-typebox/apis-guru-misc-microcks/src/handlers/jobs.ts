import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CounterSchema, ImportJobSchema } from '../components'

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
      description: 'Retrieve a list of ImportJobs',
      operationId: 'GetImportJobs',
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
      summary: 'Get ImportJobs',
      tags: ['job'],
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
      description: 'Create a new ImportJob',
      operationId: 'CreateImportJob',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ImportJobSchema)) },
          },
          description: 'Created ImportJob',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Create ImportJob',
      tags: ['job'],
    }),
    validator('json', toStandardSchemaV1(ImportJobSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobs/count',
    describeRoute({
      operationId: 'GetImportJobCounter',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CounterSchema)) } },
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ImportJobSchema)) },
          },
          description: 'Found ImportJob',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Get ImportJob',
      tags: ['job'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/jobs/:id',
    describeRoute({
      description: 'Update an ImportJob',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ImportJobSchema)) },
          },
          description: 'Updated ImportJob',
        },
      },
      summary: 'Update ImportJob',
      tags: ['job'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(ImportJobSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/jobs/:id/activate',
    describeRoute({
      description: 'Make an ImportJob active, so that it is executed',
      operationId: 'ActivateImportJob',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ImportJobSchema)) },
          },
          description: 'ImportJob is activated',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Activate an ImportJob',
      tags: ['job'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/jobs/:id/start',
    describeRoute({
      description: 'Starting an ImportJob forces it to immediatly import mock definitions',
      operationId: 'StartImportJob',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ImportJobSchema)) },
          },
          description: 'Started ImportJob',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Start an ImportJob',
      tags: ['job'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ImportJobSchema)) },
          },
          description: 'Stopped ImportJob',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Stop an ImportJob',
      tags: ['job'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
