import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DeviceSchema, DeviceAccumulatorsSchema } from '../components'

export const devicesHandler = new Hono()
  .get(
    '/devices',
    describeRoute({
      description: "Without any params, returns a list of the user's devices",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(DeviceSchema)) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'No permission' },
      },
      summary: 'Fetch a list of Devices',
      tags: ['Devices'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          all: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          userId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          uniqueId: v.string(),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', DeviceAccumulatorsSchema),
    (c) => { throw new Error('Not implemented') },
  )
