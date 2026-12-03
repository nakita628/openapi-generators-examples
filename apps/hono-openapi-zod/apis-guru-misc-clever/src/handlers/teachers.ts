import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DistrictResponseSchema,
  GradeLevelsResponseSchema,
  SchoolResponseSchema,
  SectionsResponseSchema,
  StudentsResponseSchema,
  TeacherResponseSchema,
  TeachersResponseSchema,
  NotFoundResponse,
} from '../components'

export const teachersHandler = new Hono()
  .get(
    '/teachers',
    describeRoute({
      description: 'Returns a list of teachers',
      operationId: 'getTeachers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TeachersResponseSchema) } },
          description: 'OK Response',
        },
      },
      tags: ['Teachers'],
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        starting_after: z.string().exactOptional(),
        ending_before: z.string().exactOptional(),
        where: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teachers/:id',
    describeRoute({
      description: 'Returns a specific teacher',
      operationId: 'getTeacher',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TeacherResponseSchema) } },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Teachers'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ include: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teachers/:id/district',
    describeRoute({
      description: 'Returns the district for a teacher',
      operationId: 'getDistrictForTeacher',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DistrictResponseSchema) } },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Teachers'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teachers/:id/grade_levels',
    describeRoute({
      description: 'Returns the grade levels for sections a teacher teaches',
      operationId: 'getGradeLevelsForTeacher',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GradeLevelsResponseSchema) } },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Teachers'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teachers/:id/school',
    describeRoute({
      description: 'Retrieves school info for a teacher.',
      operationId: 'getSchoolForTeacher',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SchoolResponseSchema) } },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Teachers'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teachers/:id/sections',
    describeRoute({
      description: 'Returns the sections for a teacher',
      operationId: 'getSectionsForTeacher',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SectionsResponseSchema) } },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Teachers'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        starting_after: z.string().exactOptional(),
        ending_before: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teachers/:id/students',
    describeRoute({
      description: 'Returns the students for a teacher',
      operationId: 'getStudentsForTeacher',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StudentsResponseSchema) } },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Teachers'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        starting_after: z.string().exactOptional(),
        ending_before: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
