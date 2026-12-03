import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  SchoolAdminResponseSchema,
  SchoolAdminsResponseSchema,
  SchoolsResponseSchema,
  NotFoundResponse,
} from '../components'

export const schoolAdminsHandler = new Hono()
  .get(
    '/school_admins',
    describeRoute({
      description: 'Returns a list of school admins',
      operationId: 'getSchoolAdmins',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SchoolAdminsResponseSchema) } },
          description: 'OK Response',
        },
      },
      tags: ['School Admins'],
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
    '/school_admins/:id',
    describeRoute({
      description: 'Returns a specific school admin',
      operationId: 'getSchoolAdmin',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SchoolAdminResponseSchema) } },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['School Admins'],
    }),
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'include?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/school_admins/:id/schools',
    describeRoute({
      description: 'Returns the schools for a school admin',
      operationId: 'getSchoolsForSchoolAdmin',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SchoolsResponseSchema) } },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['School Admins'],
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
