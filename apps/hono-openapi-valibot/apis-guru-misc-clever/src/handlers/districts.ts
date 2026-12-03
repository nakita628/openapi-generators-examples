import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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

export const districtsHandler = new Hono()
  .get(
    '/districts',
    describeRoute({
      description:
        'Returns a list of districts. In practice this will only return the one district associated with the bearer token',
      operationId: 'getDistricts',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DistrictsResponseSchema) } },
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
          content: { 'application/json': { schema: resolver(DistrictResponseSchema) } },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Districts'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('query', v.partial(v.object({ include: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/districts/:id/admins',
    describeRoute({
      description: 'Returns the admins for a district',
      operationId: 'getAdminsForDistrict',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DistrictAdminsResponseSchema) } },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Districts'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/districts/:id/schools',
    describeRoute({
      description: 'Returns the schools for a district',
      operationId: 'getSchoolsForDistrict',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SchoolsResponseSchema) } },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Districts'],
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
          where: v.string(),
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
          content: { 'application/json': { schema: resolver(SectionsResponseSchema) } },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Districts'],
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
          where: v.string(),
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
          content: { 'application/json': { schema: resolver(DistrictStatusResponsesSchema) } },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Districts'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/districts/:id/students',
    describeRoute({
      description: 'Returns the students for a district',
      operationId: 'getStudentsForDistrict',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StudentsResponseSchema) } },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Districts'],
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
          where: v.string(),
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
          content: { 'application/json': { schema: resolver(TeachersResponseSchema) } },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Districts'],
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
          where: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
