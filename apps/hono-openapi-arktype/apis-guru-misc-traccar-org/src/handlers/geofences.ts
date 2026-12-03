import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { GeofenceSchema } from '../components'

export const geofencesHandler = new Hono()
  .get(
    '/geofences',
    describeRoute({
      description: 'Without params, it returns a list of Geofences the user has access to',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(GeofenceSchema).array()) } },
          description: 'OK',
        },
      },
      summary: 'Fetch a list of Geofences',
      tags: ['Geofences'],
    }),
    validator(
      'query',
      type({
        'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'userId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'deviceId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'groupId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
