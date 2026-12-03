import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DistrictAdminsResponseSchema,
  DistrictResponseSchema,
  DistrictStatusResponsesSchema,
  DistrictsResponseSchema,
  SchoolsResponseSchema,
  SectionsResponseSchema,
  StudentsResponseSchema,
  TeachersResponseSchema,
  NotFoundResponse,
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

export const districtsHandler = new Hono()
  .get(
    '/districts',
    describeRoute({
      description:
        'Returns a list of districts. In practice this will only return the one district associated with the bearer token',
      operationId: 'getDistricts',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DistrictsResponseSchema)) },
          },
          description: 'OK Response',
        },
      },
      tags: ['Districts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/districts/:id',
    describeRoute({
      description: 'Returns a specific district',
      operationId: 'getDistrict',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DistrictResponseSchema)) },
          },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Districts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ include: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/districts/:id/admins',
    describeRoute({
      description: 'Returns the admins for a district',
      operationId: 'getAdminsForDistrict',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DistrictAdminsResponseSchema)),
            },
          },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Districts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/districts/:id/schools',
    describeRoute({
      description: 'Returns the schools for a district',
      operationId: 'getSchoolsForDistrict',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SchoolsResponseSchema)) },
          },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Districts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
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
          starting_after: Type.Optional(Type.String()),
          ending_before: Type.Optional(Type.String()),
          where: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/districts/:id/sections',
    describeRoute({
      description: 'Returns the sections for a district',
      operationId: 'getSectionsForDistrict',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SectionsResponseSchema)) },
          },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Districts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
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
          starting_after: Type.Optional(Type.String()),
          ending_before: Type.Optional(Type.String()),
          where: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/districts/:id/status',
    describeRoute({
      description: 'Returns the status of the district',
      operationId: 'getDistrictStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DistrictStatusResponsesSchema)),
            },
          },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Districts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/districts/:id/students',
    describeRoute({
      description: 'Returns the students for a district',
      operationId: 'getStudentsForDistrict',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StudentsResponseSchema)) },
          },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Districts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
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
          starting_after: Type.Optional(Type.String()),
          ending_before: Type.Optional(Type.String()),
          where: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/districts/:id/teachers',
    describeRoute({
      description: 'Returns the teachers for a district',
      operationId: 'getTeachersForDistrict',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TeachersResponseSchema)) },
          },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Districts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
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
          starting_after: Type.Optional(Type.String()),
          ending_before: Type.Optional(Type.String()),
          where: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
