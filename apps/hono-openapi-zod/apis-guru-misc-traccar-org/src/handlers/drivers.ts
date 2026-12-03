import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DriverSchema } from '../components'

export const driversHandler = new Hono()
  .get(
    '/drivers',
    describeRoute({
      description: 'Without params, it returns a list of Drivers the user has access to',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(DriverSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Fetch a list of Drivers',
      tags: ['Drivers'],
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
    '/drivers',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DriverSchema) } },
          description: 'OK',
        },
      },
      summary: 'Create a Driver',
      tags: ['Drivers'],
    }),
    validator('json', DriverSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/drivers/:id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DriverSchema) } },
          description: 'OK',
        },
      },
      summary: 'Update a Driver',
      tags: ['Drivers'],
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
    validator('json', DriverSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/drivers/:id',
    describeRoute({
      responses: { '204': { content: {}, description: 'No Content' } },
      summary: 'Delete a Driver',
      tags: ['Drivers'],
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
