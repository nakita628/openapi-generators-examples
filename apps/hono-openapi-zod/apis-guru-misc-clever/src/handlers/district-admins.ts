import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DistrictAdminResponseSchema,
  DistrictAdminsResponseSchema,
  NotFoundResponse,
} from '../components'

export const districtAdminsHandler = new Hono()
  .get(
    '/district_admins',
    describeRoute({
      description: 'Returns a list of district admins',
      operationId: 'getDistrictAdmins',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DistrictAdminsResponseSchema) } },
          description: 'OK Response',
        },
      },
      tags: ['District Admins'],
    }),
    validator(
      'query',
      z.object({
        starting_after: z.string().exactOptional(),
        ending_before: z.string().exactOptional(),
        show_links: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/district_admins/:id',
    describeRoute({
      description: 'Returns a specific district admin',
      operationId: 'getDistrictAdmin',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DistrictAdminResponseSchema) } },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['District Admins'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
