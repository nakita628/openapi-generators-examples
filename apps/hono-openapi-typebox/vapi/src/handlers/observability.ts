import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateScorecardDTOSchema,
  ScorecardSchema,
  ScorecardPaginatedResponseSchema,
  UpdateScorecardDTOSchema,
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

export const observabilityHandler = new Hono()
  .get(
    '/observability/scorecard/:id',
    describeRoute({
      operationId: 'ScorecardController_get',
      summary: 'Get Scorecard',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ScorecardSchema)) },
          },
        },
      },
      tags: ['Observability/Scorecard'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/observability/scorecard/:id',
    describeRoute({
      operationId: 'ScorecardController_remove',
      summary: 'Delete Scorecard',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ScorecardSchema)) },
          },
        },
      },
      tags: ['Observability/Scorecard'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/observability/scorecard/:id',
    describeRoute({
      operationId: 'ScorecardController_update',
      summary: 'Update Scorecard',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ScorecardSchema)) },
          },
        },
      },
      tags: ['Observability/Scorecard'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateScorecardDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/observability/scorecard',
    describeRoute({
      operationId: 'ScorecardController_getPaginated',
      summary: 'List Scorecards',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ScorecardPaginatedResponseSchema)),
            },
          },
        },
      },
      tags: ['Observability/Scorecard'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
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
    '/observability/scorecard',
    describeRoute({
      operationId: 'ScorecardController_create',
      summary: 'Create Scorecard',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ScorecardSchema)) },
          },
        },
      },
      tags: ['Observability/Scorecard'],
      security: [{ bearer: [] }],
    }),
    validator('json', toStandardSchemaV1(CreateScorecardDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
