import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DriverSchema } from '../components'

export const driversHandler = new Hono()
  .get(
    '/drivers',
    describeRoute({
      description: 'Without params, it returns a list of Drivers the user has access to',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(DriverSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Fetch a list of Drivers',
      tags: ['Drivers'],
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
          deviceId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          groupId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          refresh: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
