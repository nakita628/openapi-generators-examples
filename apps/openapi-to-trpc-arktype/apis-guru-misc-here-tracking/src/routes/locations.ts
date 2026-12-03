import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const locationsRouter = t.router({
  getLocationsV4: t.procedure
    .input(
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'pageToken?': 'string',
        'geofenceId?': type('string.uuid').describe('Geofence ID'),
        'name?': 'string',
        'street?': 'string',
        'city?': 'string',
        'postalCode?': 'string',
        'state?': 'string',
        'country?': 'string',
        'locationId?': 'string',
        'sort?': type(
          type('string').and(/^(locationId|name|street|city|postalCode|state|country):(asc|desc)$/),
        ).or(
          type(
            type('string').and(
              /^(locationId|name|street|city|postalCode|state|country):(asc|desc)$/,
            ),
          ).array(),
        ),
        'externalLocationId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('External location id in external cloud'),
      }),
    )
    .output(
      type({
        count: type('number.integer >= 0 & number.integer <= 100').describe(
          'Number of items returned in the response',
        ),
        items: type(
          type({
            'address?': type({
              'city?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                )
                .describe('City'),
              'country?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                )
                .describe('Country'),
              'postalCode?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
                )
                .describe('Postal code'),
              'state?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                )
                .describe('State'),
              'street?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                )
                .describe('Street address'),
            }).describe('Location address.'),
            'description?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              )
              .describe('Description of the location.'),
            'externalLocationId?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              )
              .describe('External location id in external cloud'),
            'geofenceId?': type('string.uuid').describe(
              'Optional geofenceId associated with the location. Has to match an existing geofenceId.',
            ),
            'location?': type({
              lat: type('number >= -90 & number <= 90').describe(
                'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
              ),
              lng: type('number >= -180 & number <= 180').describe(
                'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
              ),
            }).describe('Location coordinates.'),
            locationId: type('string')
              .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .describe('Location ID'),
            'name?': type('string')
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Name of the location.'),
            '+': 'reject',
          }).describe('Location object body.'),
        ).array(),
        limit: type('number.integer >= 1 & number.integer <= 100').describe(
          'Maximum number of items as specified in request',
        ),
        'nextPageToken?': type('string').describe('Token to fetch the next page (if exists)'),
        'total?': type('number.integer').describe('Total number of locations for query'),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLocationsV4: t.procedure
    .input(
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        'address?': type({
          'city?': type('string')
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
            .describe('City'),
          'country?': type('string')
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
            .describe('Country'),
          'postalCode?': type('string')
            .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
            .describe('Postal code'),
          'state?': type('string')
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
            .describe('State'),
          'street?': type('string')
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
            .describe('Street address'),
        }).describe('Location address.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Description of the location.'),
        'externalLocationId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('External location id in external cloud'),
        'geofenceId?': type('string.uuid').describe(
          'Optional geofence ID associated with the location. A geofence with the specified ID must exist.',
        ),
        'location?': type({
          lat: type('number >= -90 & number <= 90').describe(
            'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
          ),
          lng: type('number >= -180 & number <= 180').describe(
            'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
          ),
        }).describe('Location coordinates.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Name of the location.'),
      }),
    )
    .output(
      type({
        locationId: type('string')
          .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Location ID'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLocationsV4: t.procedure
    .input(
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocationsV4Health: t.procedure
    .output(type({ 'message?': type('string').describe('Health status') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocationsV4Version: t.procedure
    .output(
      type('unknown').describe(
        'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocationsV4LocationId: t.procedure
    .input(
      type({
        locationId: type('string').and(
          /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    )
    .output(
      type({
        'address?': type({
          'city?': type('string')
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
            .describe('City'),
          'country?': type('string')
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
            .describe('Country'),
          'postalCode?': type('string')
            .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
            .describe('Postal code'),
          'state?': type('string')
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
            .describe('State'),
          'street?': type('string')
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
            .describe('Street address'),
        }).describe('Location address.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Description of the location.'),
        'externalLocationId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('External location id in external cloud'),
        'geofenceId?': type('string.uuid').describe(
          'Optional geofenceId associated with the location. Has to match an existing geofenceId.',
        ),
        'location?': type({
          lat: type('number >= -90 & number <= 90').describe(
            'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
          ),
          lng: type('number >= -180 & number <= 180').describe(
            'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
          ),
        }).describe('Location coordinates.'),
        locationId: type('string')
          .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Location ID'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Name of the location.'),
        '+': 'reject',
      }).describe('Location object body.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLocationsV4LocationId: t.procedure
    .input(
      type({
        locationId: type('string').and(
          /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
        'address?': type({
          'city?': type('string')
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
            .describe('City'),
          'country?': type('string')
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
            .describe('Country'),
          'postalCode?': type('string')
            .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
            .describe('Postal code'),
          'state?': type('string')
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
            .describe('State'),
          'street?': type('string')
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
            .describe('Street address'),
        }).describe('Location address.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Description of the location.'),
        'externalLocationId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('External location id in external cloud'),
        'geofenceId?': type('string.uuid').describe(
          'Optional geofence ID associated with the location. A geofence with the specified ID must exist.',
        ),
        'location?': type({
          lat: type('number >= -90 & number <= 90').describe(
            'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
          ),
          lng: type('number >= -180 & number <= 180').describe(
            'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
          ),
        }).describe('Location coordinates.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Name of the location.'),
      }),
    )
    .output(
      type({
        'address?': type({
          'city?': type('string')
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
            .describe('City'),
          'country?': type('string')
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
            .describe('Country'),
          'postalCode?': type('string')
            .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
            .describe('Postal code'),
          'state?': type('string')
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
            .describe('State'),
          'street?': type('string')
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
            .describe('Street address'),
        }).describe('Location address.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Description of the location.'),
        'externalLocationId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('External location id in external cloud'),
        'geofenceId?': type('string.uuid').describe(
          'Optional geofenceId associated with the location. Has to match an existing geofenceId.',
        ),
        'location?': type({
          lat: type('number >= -90 & number <= 90').describe(
            'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
          ),
          lng: type('number >= -180 & number <= 180').describe(
            'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
          ),
        }).describe('Location coordinates.'),
        locationId: type('string')
          .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Location ID'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Name of the location.'),
        '+': 'reject',
      }).describe('Location object body.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLocationsV4LocationId: t.procedure
    .input(
      type({
        locationId: type('string').and(
          /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
