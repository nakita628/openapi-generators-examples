import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DistrictResponseSchema,
  SchoolResponseSchema,
  SectionsResponseSchema,
  StudentContactsForStudentResponseSchema,
  StudentResponseSchema,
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

export const studentsHandler = new Hono()
  .get(
    '/students',
    describeRoute({
      description: 'Returns a list of students',
      operationId: 'getStudents',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StudentsResponseSchema)) },
          },
          description: 'OK Response',
        },
      },
      tags: ['Students'],
    }),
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
    '/students/:id',
    describeRoute({
      description: 'Returns a specific student',
      operationId: 'getStudent',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StudentResponseSchema)) },
          },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Students'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ include: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/students/:id/contacts',
    describeRoute({
      description: 'Returns the contacts for a student',
      operationId: 'getContactsForStudent',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StudentContactsForStudentResponseSchema)),
            },
          },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Students'],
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/students/:id/district',
    describeRoute({
      description: 'Returns the district for a student',
      operationId: 'getDistrictForStudent',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DistrictResponseSchema)) },
          },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Students'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/students/:id/school',
    describeRoute({
      description: 'Returns the primary school for a student',
      operationId: 'getSchoolForStudent',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SchoolResponseSchema)) },
          },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Students'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/students/:id/sections',
    describeRoute({
      description: 'Returns the sections for a student',
      operationId: 'getSectionsForStudent',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SectionsResponseSchema)) },
          },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Students'],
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/students/:id/teachers',
    describeRoute({
      description: 'Returns the teachers for a student',
      operationId: 'getTeachersForStudent',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TeachersResponseSchema)) },
          },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Students'],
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
