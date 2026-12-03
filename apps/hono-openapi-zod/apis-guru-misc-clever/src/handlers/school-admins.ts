import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ include: z.string().exactOptional() })),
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
