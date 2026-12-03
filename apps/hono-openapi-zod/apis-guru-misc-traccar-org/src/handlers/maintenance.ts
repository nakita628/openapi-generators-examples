import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { MaintenanceSchema } from '../components'

export const maintenanceHandler = new Hono()
  .get(
    '/maintenance',
    describeRoute({
      description: 'Without params, it returns a list of Maintenance the user has access to',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(MaintenanceSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Fetch a list of Maintenance',
      tags: ['Maintenance'],
    }),
    validator(
      'query',
      z.object({
        all: z.stringbool().exactOptional(),
        userId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        deviceId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        groupId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        refresh: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/maintenance',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MaintenanceSchema) } },
          description: 'OK',
        },
      },
      summary: 'Create a Maintenance',
      tags: ['Maintenance'],
    }),
    validator('json', MaintenanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/maintenance/:id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MaintenanceSchema) } },
          description: 'OK',
        },
      },
      summary: 'Update a Maintenance',
      tags: ['Maintenance'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', MaintenanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/maintenance/:id',
    describeRoute({
      responses: { '204': { content: {}, description: 'No Content' } },
      summary: 'Delete a Maintenance',
      tags: ['Maintenance'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
