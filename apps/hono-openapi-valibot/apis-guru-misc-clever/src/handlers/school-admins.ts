import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ id: v.string() })),
    validator('query', v.partial(v.object({ include: v.string() }))),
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
