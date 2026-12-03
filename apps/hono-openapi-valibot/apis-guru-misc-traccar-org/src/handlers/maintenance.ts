import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { MaintenanceSchema } from '../components'

export const maintenanceHandler = new Hono()
  .get(
    '/maintenance',
    describeRoute({
      description: 'Without params, it returns a list of Maintenance the user has access to',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(MaintenanceSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Fetch a list of Maintenance',
      tags: ['Maintenance'],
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
