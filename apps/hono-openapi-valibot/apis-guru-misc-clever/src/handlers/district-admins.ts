import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({ starting_after: v.string(), ending_before: v.string(), show_links: v.string() }),
      ),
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
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
