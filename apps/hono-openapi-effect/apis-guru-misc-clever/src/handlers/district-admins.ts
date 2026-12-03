import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DistrictAdminsResponseSchema)),
            },
          },
          description: 'OK Response',
        },
      },
      tags: ['District Admins'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          starting_after: Schema.optionalKey(Schema.String),
          ending_before: Schema.optionalKey(Schema.String),
          show_links: Schema.optionalKey(Schema.String),
        }),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DistrictAdminResponseSchema)),
            },
          },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['District Admins'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
