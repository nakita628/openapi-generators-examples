import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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

export const studentsHandler = new Hono()
  .get(
    '/students',
    describeRoute({
      description: 'Returns a list of students',
      operationId: 'getStudents',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StudentsResponseSchema) } },
          description: 'OK Response',
        },
      },
      tags: ['Students'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          starting_after: v.string(),
          ending_before: v.string(),
          where: v.string(),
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
          content: { 'application/json': { schema: resolver(StudentResponseSchema) } },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Students'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('query', v.partial(v.object({ include: v.string() }))),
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
            'application/json': { schema: resolver(StudentContactsForStudentResponseSchema) },
          },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Students'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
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
          content: { 'application/json': { schema: resolver(DistrictResponseSchema) } },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Students'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/students/:id/school',
    describeRoute({
      description: 'Returns the primary school for a student',
      operationId: 'getSchoolForStudent',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SchoolResponseSchema) } },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Students'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/students/:id/sections',
    describeRoute({
      description: 'Returns the sections for a student',
      operationId: 'getSectionsForStudent',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SectionsResponseSchema) } },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Students'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          starting_after: v.string(),
          ending_before: v.string(),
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
          content: { 'application/json': { schema: resolver(TeachersResponseSchema) } },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Students'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          starting_after: v.string(),
          ending_before: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
