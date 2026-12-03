import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AssistantManagedConflictResponseDTOSchema,
  CreateStructuredOutputDTOSchema,
  StructuredOutputRunResultSchema,
  StructuredOutputRunPreviewResponseSchema,
  StructuredOutputRerunResponseSchema,
  StructuredOutputSchema,
  StructuredOutputPaginatedResponseSchema,
  UpdateStructuredOutputDTOSchema,
  StructuredOutputRunDTOSchema,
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

export const structuredOutputHandler = new Hono()
  .get(
    '/structured-output',
    describeRoute({
      operationId: 'StructuredOutputController_findAll',
      summary: 'List Structured Outputs',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StructuredOutputPaginatedResponseSchema)),
            },
          },
        },
      },
      tags: ['Structured Outputs'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sortOrder: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
          sortBy: Type.Optional(
            Type.Union([Type.Literal('createdAt'), Type.Literal('duration'), Type.Literal('cost')]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          createdAtGt: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtLt: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtGe: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtLe: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtGt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtLt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtGe: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtLe: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/structured-output',
    describeRoute({
      operationId: 'StructuredOutputController_create',
      summary: 'Create Structured Output',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StructuredOutputSchema)) },
          },
        },
        '409': {
          description:
            'The write links or unlinks an assistant managed by Vapi for CX, which would rewrite its artifact plan.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssistantManagedConflictResponseDTOSchema)),
            },
          },
        },
      },
      tags: ['Structured Outputs'],
      security: [{ bearer: [] }],
    }),
    validator('json', toStandardSchemaV1(CreateStructuredOutputDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/structured-output/:id',
    describeRoute({
      operationId: 'StructuredOutputController_findOne',
      summary: 'Get Structured Output',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StructuredOutputSchema)) },
          },
        },
      },
      tags: ['Structured Outputs'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/structured-output/:id',
    describeRoute({
      operationId: 'StructuredOutputController_remove',
      summary: 'Delete Structured Output',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StructuredOutputSchema)) },
          },
        },
        '409': {
          description:
            'The write links or unlinks an assistant managed by Vapi for CX, which would rewrite its artifact plan.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssistantManagedConflictResponseDTOSchema)),
            },
          },
        },
      },
      tags: ['Structured Outputs'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/structured-output/:id',
    describeRoute({
      operationId: 'StructuredOutputController_update',
      summary: 'Update Structured Output',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StructuredOutputSchema)) },
          },
        },
        '409': {
          description:
            'The write links or unlinks an assistant managed by Vapi for CX, which would rewrite its artifact plan.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssistantManagedConflictResponseDTOSchema)),
            },
          },
        },
      },
      tags: ['Structured Outputs'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('query', toStandardSchemaV1(Type.Object({ schemaOverride: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateStructuredOutputDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/structured-output/run',
    describeRoute({
      operationId: 'StructuredOutputController_run',
      summary: 'Run Structured Output',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Intersect([
                      StructuredOutputRunPreviewResponseSchema,
                      Type.Record(Type.String(), StructuredOutputRunResultSchema),
                    ]),
                    StructuredOutputRerunResponseSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '201': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
      },
      tags: ['Structured Outputs'],
      security: [{ bearer: [] }],
    }),
    validator('json', toStandardSchemaV1(StructuredOutputRunDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
