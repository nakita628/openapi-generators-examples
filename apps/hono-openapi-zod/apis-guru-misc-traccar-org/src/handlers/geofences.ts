import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { GeofenceSchema } from '../components'

export const geofencesHandler = new Hono()
  .get(
    '/geofences',
    describeRoute({
      description: 'Without params, it returns a list of Geofences the user has access to',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(GeofenceSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Fetch a list of Geofences',
      tags: ['Geofences'],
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
