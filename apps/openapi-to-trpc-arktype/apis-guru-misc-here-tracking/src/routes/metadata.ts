import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const metadataRouter = t.router({
  postMetadataV2DevicesBatch: t.procedure
    .input(
      type({
        'pageToken?': 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        body: type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe(
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
            ),
        ).array(),
      }),
    )
    .output(
      type(
        type({
          'count?': type('number.integer >= 0 & number.integer <= 100').describe(
            'The number of items in the response.',
          ),
          'pageToken?': type('string').describe(
            'A token that can be used to retrieve the next page of the response.',
          ),
        }),
      ).and(
        type({
          data: type(
            type({
              data: type({}).describe('Metadata JSON object\n'),
              id: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe(
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                ),
              '+': 'reject',
            }),
          ).array(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataV2DevicesTrackingId: t.procedure
    .input(
      type({
        trackingId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
        'appId?': type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type({}).describe('Metadata JSON object\n'),
        id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMetadataV2DevicesTrackingId: t.procedure
    .input(
      type({
        trackingId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
        'appId?': type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
        body: type({}),
      }),
    )
    .output(
      type({
        data: type({}).describe('Metadata JSON object\n'),
        id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetadataV2DevicesTrackingId: t.procedure
    .input(
      type({
        trackingId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
        'appId?': type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataV2GeofencesBatch: t.procedure
    .input(
      type({
        'pageToken?': 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        body: type(type('string.uuid').describe('Geofence ID')).array(),
      }),
    )
    .output(
      type(
        type({
          'count?': type('number.integer >= 0 & number.integer <= 100').describe(
            'The number of items in the response.',
          ),
          'pageToken?': type('string').describe(
            'A token that can be used to retrieve the next page of the response.',
          ),
        }),
      ).and(
        type({
          data: type(
            type({
              data: type({}).describe('Metadata JSON object\n'),
              id: type('string.uuid').describe('Geofence ID'),
              '+': 'reject',
            }),
          ).array(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataV2GeofencesGeofenceId: t.procedure
    .input(type({ geofenceId: 'string.uuid' }))
    .output(
      type({
        data: type({}).describe('Metadata JSON object\n'),
        id: type('string.uuid').describe('Geofence ID'),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMetadataV2GeofencesGeofenceId: t.procedure
    .input(type({ geofenceId: 'string.uuid', body: type({}) }))
    .output(
      type({
        data: type({}).describe('Metadata JSON object\n'),
        id: type('string.uuid').describe('Geofence ID'),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetadataV2GeofencesGeofenceId: t.procedure
    .input(type({ geofenceId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataV2Health: t.procedure
    .output(type({ 'message?': type('string').describe('Health status') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataV2SensorRulesBatch: t.procedure
    .input(
      type({
        'pageToken?': 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        body: type(type('string.uuid').describe('Sensor rule ID')).array(),
      }),
    )
    .output(
      type(
        type({
          'count?': type('number.integer >= 0 & number.integer <= 100').describe(
            'The number of items in the response.',
          ),
          'pageToken?': type('string').describe(
            'A token that can be used to retrieve the next page of the response.',
          ),
        }),
      ).and(
        type({
          data: type(
            type({
              data: type({}).describe('Metadata JSON object\n'),
              id: type('string.uuid').describe('Sensor rule ID'),
              '+': 'reject',
            }),
          ).array(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataV2SensorRulesSensorRuleId: t.procedure
    .input(type({ sensorRuleId: type('string.uuid').describe('Must be a valid UUIDv4.\n') }))
    .output(
      type({
        data: type({}).describe('Metadata JSON object\n'),
        id: type('string.uuid').describe('Sensor rule ID'),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMetadataV2SensorRulesSensorRuleId: t.procedure
    .input(
      type({
        sensorRuleId: type('string.uuid').describe('Must be a valid UUIDv4.\n'),
        body: type({}),
      }),
    )
    .output(
      type({
        data: type({}).describe('Metadata JSON object\n'),
        id: type('string.uuid').describe('Sensor rule ID'),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetadataV2SensorRulesSensorRuleId: t.procedure
    .input(type({ sensorRuleId: type('string.uuid').describe('Must be a valid UUIDv4.\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataV2Version: t.procedure
    .output(
      type('unknown').describe(
        'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
