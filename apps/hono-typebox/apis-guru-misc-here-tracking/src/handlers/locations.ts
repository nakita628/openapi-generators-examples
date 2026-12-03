import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const locationsHandler = new Hono()
  .get(
    '/locations/v4',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 50,
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
        geofenceId: Type.Optional(Type.String({ format: 'uuid', description: 'Geofence ID' })),
        name: Type.Optional(Type.String()),
        street: Type.Optional(Type.String()),
        city: Type.Optional(Type.String()),
        postalCode: Type.Optional(Type.String()),
        state: Type.Optional(Type.String()),
        country: Type.Optional(Type.String()),
        locationId: Type.Optional(Type.String()),
        sort: Type.Optional(
          Type.Union([
            Type.String({
              pattern: '^(locationId|name|street|city|postalCode|state|country):(asc|desc)$',
            }),
            Type.Array(
              Type.String({
                pattern: '^(locationId|name|street|city|postalCode|state|country):(asc|desc)$',
              }),
            ),
          ]),
        ),
        externalLocationId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 100,
            description: 'External location id in external cloud',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/locations/v4',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 50,
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    tbValidator(
      'json',
      Type.Union([Type.Any(), Type.Any()], {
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
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 50,
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(Type.String({ format: 'uuid' })),
        'x-confirm': Type.Literal('true'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/locations/v4/health', (c) => { throw new Error('Not implemented') })
  .get('/locations/v4/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/locations/v4/:locationId',
    tbValidator(
      'param',
      Type.Object({
        locationId: Type.String({
          pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/locations/v4/:locationId',
    tbValidator(
      'param',
      Type.Object({
        locationId: Type.String({
          pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([Type.Any(), Type.Any()], {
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
    tbValidator(
      'param',
      Type.Object({
        locationId: Type.String({
          pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
