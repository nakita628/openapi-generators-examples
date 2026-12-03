import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const locationsHandler = new Hono()
  .get(
    '/locations/v4',
    sValidator(
      'query',
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        geofenceId: z.uuid().meta({ description: 'Geofence ID' }).exactOptional(),
        name: z.string().exactOptional(),
        street: z.string().exactOptional(),
        city: z.string().exactOptional(),
        postalCode: z.string().exactOptional(),
        state: z.string().exactOptional(),
        country: z.string().exactOptional(),
        locationId: z.string().exactOptional(),
        sort: z
          .union([
            z.string().regex(/^(locationId|name|street|city|postalCode|state|country):(asc|desc)$/),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .string()
                  .regex(/^(locationId|name|street|city|postalCode|state|country):(asc|desc)$/),
              ),
            ),
          ])
          .exactOptional(),
        externalLocationId: z
          .string()
          .min(1)
          .max(100)
          .meta({ description: 'External location id in external cloud' })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/locations/v4',
    sValidator(
      'query',
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    sValidator(
      'json',
      z
        .union([z.any(), z.any()])
        .meta({
          description: 'Body for creating a location.',
          examples: [
            {
              description: 'Rostock Port Hafenbecken C',
              geofenceId: '57713e50-194e-4803-8ca6-1e794e916094',
              location: { lat: 54.155147, lng: 12.12204 },
              name: 'Rostock Port',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/locations/v4',
    sValidator(
      'query',
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'x-request-id': z.uuid().exactOptional(), 'x-confirm': z.literal('true') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/locations/v4/health', (c) => { throw new Error('Not implemented') })
  .get('/locations/v4/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/locations/v4/:locationId',
    sValidator(
      'param',
      z.object({
        locationId: z
          .string()
          .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/locations/v4/:locationId',
    sValidator(
      'param',
      z.object({
        locationId: z
          .string()
          .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
      }),
    ),
    sValidator(
      'json',
      z
        .union([z.any(), z.any()])
        .meta({
          description: 'Body for creating a location.',
          examples: [
            {
              description: 'Rostock Port Hafenbecken C',
              geofenceId: '57713e50-194e-4803-8ca6-1e794e916094',
              location: { lat: 54.155147, lng: 12.12204 },
              name: 'Rostock Port',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/locations/v4/:locationId',
    sValidator(
      'param',
      z.object({
        locationId: z
          .string()
          .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
