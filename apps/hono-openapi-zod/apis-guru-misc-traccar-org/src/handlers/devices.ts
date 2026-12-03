import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DeviceSchema, DeviceAccumulatorsSchema } from '../components'

export const devicesHandler = new Hono()
  .get(
    '/devices',
    describeRoute({
      description: "Without any params, returns a list of the user's devices",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(DeviceSchema)) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'No permission' },
      },
      summary: 'Fetch a list of Devices',
      tags: ['Devices'],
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
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        uniqueId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceSchema) } },
          description: 'OK',
        },
      },
      summary: 'Create a Device',
      tags: ['Devices'],
    }),
    validator('json', DeviceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceSchema) } },
          description: 'OK',
        },
      },
      summary: 'Update a Device',
      tags: ['Devices'],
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
    validator('json', DeviceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/devices/:id',
    describeRoute({
      responses: { '204': { content: {}, description: 'No Content' } },
      summary: 'Delete a Device',
      tags: ['Devices'],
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
  .put(
    '/devices/:id/accumulators',
    describeRoute({
      responses: { '204': { content: {}, description: 'No Content' } },
      summary: 'Update total distance and hours of the Device',
      tags: ['Devices'],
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
    validator('json', DeviceAccumulatorsSchema),
    (c) => { throw new Error('Not implemented') },
  )
