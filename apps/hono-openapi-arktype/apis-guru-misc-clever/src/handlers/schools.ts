import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DistrictResponseSchema,
  SchoolResponseSchema,
  SchoolsResponseSchema,
  SectionsResponseSchema,
  StudentsResponseSchema,
  TeachersResponseSchema,
  NotFoundResponse,
} from '../components'

export const schoolsHandler = new Hono()
  .get(
    '/schools',
    describeRoute({
      description: 'Returns a list of schools',
      operationId: 'getSchools',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SchoolsResponseSchema) } },
          description: 'OK Response',
        },
      },
      tags: ['Schools'],
    }),
    validator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'starting_after?': 'string',
        'ending_before?': 'string',
        'where?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schools/:id',
    describeRoute({
      description: 'Returns a specific school',
      operationId: 'getSchool',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SchoolResponseSchema) } },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Schools'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schools/:id/district',
    describeRoute({
      description: 'Returns the district for a school',
      operationId: 'getDistrictForSchool',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DistrictResponseSchema) } },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Schools'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schools/:id/sections',
    describeRoute({
      description: 'Returns the sections for a school',
      operationId: 'getSectionsForSchool',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SectionsResponseSchema) } },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Schools'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'starting_after?': 'string',
        'ending_before?': 'string',
        'where?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schools/:id/students',
    describeRoute({
      description: 'Returns the students for a school',
      operationId: 'getStudentsForSchool',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StudentsResponseSchema) } },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Schools'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'starting_after?': 'string',
        'ending_before?': 'string',
        'where?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schools/:id/teachers',
    describeRoute({
      description: 'Returns the teachers for a school',
      operationId: 'getTeachersForSchool',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TeachersResponseSchema) } },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Schools'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'starting_after?': 'string',
        'ending_before?': 'string',
        'where?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
