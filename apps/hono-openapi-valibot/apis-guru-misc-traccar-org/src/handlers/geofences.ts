import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { GeofenceSchema } from '../components'

export const geofencesHandler = new Hono()
  .get(
    '/geofences',
    describeRoute({
      description: 'Without params, it returns a list of Geofences the user has access to',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(GeofenceSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Fetch a list of Geofences',
      tags: ['Geofences'],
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
    '/geofences',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GeofenceSchema) } },
          description: 'OK',
        },
      },
      summary: 'Create a Geofence',
      tags: ['Geofences'],
    }),
    validator('json', GeofenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/geofences/:id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GeofenceSchema) } },
          description: 'OK',
        },
      },
      summary: 'Update a Geofence',
      tags: ['Geofences'],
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
    validator('json', GeofenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/geofences/:id',
    describeRoute({
      responses: { '204': { content: {}, description: 'No Content' } },
      summary: 'Delete a Geofence',
      tags: ['Geofences'],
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
