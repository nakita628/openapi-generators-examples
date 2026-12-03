import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const labelsRouter = t.router({
  getLabelsV4Health: t.procedure
    .output(type({ 'message?': type('string').describe('Health status') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelsV4Version: t.procedure
    .output(
      type('unknown').describe(
        'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelsV4ResourceType: t.procedure
    .input(
      type({
        resourceType: "'device' | 'geofence' | 'location' | 'rule' | 'sensorRule' | 'shipment'",
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        'labels?': type({}),
        'pageToken?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'fields?': 'string[]',
      }),
    )
    .output(
      type({
        count: type('number.integer >= 0 & number.integer <= 100').describe(
          'Number of items returned in the response',
        ),
        items: type(
          type({
            'labels?': type({}).describe('An object containing label key-value pairs.'),
            resourceId: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe(
                'The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n',
              ),
            'resourceType?': type(
              "'device' | 'geofence' | 'location' | 'rule' | 'sensorRule' | 'shipment'",
            ).describe('The resource type, for example "device", "geofence".'),
          }),
        ).array(),
        limit: type('number.integer >= 1 & number.integer <= 100').describe(
          'Maximum number of items as specified in request',
        ),
        'nextPageToken?': type('string').describe('Token to fetch the next page (if exists)'),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelsV4ResourceTypeKeys: t.procedure
    .input(
      type({
        resourceType: "'device' | 'geofence' | 'location' | 'rule' | 'sensorRule' | 'shipment'",
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
      }),
    )
    .output(
      type({
        keys: type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('The label keys'),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelsV4ResourceTypeKeysKeyValues: t.procedure
    .input(
      type({
        resourceType: "'device' | 'geofence' | 'location' | 'rule' | 'sensorRule' | 'shipment'",
        key: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
      }),
    )
    .output(
      type({
        values: type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('The label values'),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelsV4ResourceTypeResourceId: t.procedure
    .input(
      type({
        resourceType: "'device' | 'geofence' | 'location' | 'rule' | 'sensorRule' | 'shipment'",
        resourceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'appId?': type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
        'fields?': 'string[]',
      }),
    )
    .output(
      type({
        'labels?': type({}).describe('An object containing label key-value pairs.'),
        resourceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n',
          ),
        'resourceType?': type(
          "'device' | 'geofence' | 'location' | 'rule' | 'sensorRule' | 'shipment'",
        ).describe('The resource type, for example "device", "geofence".'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLabelsV4ResourceTypeResourceId: t.procedure
    .input(
      type({
        resourceType: "'device' | 'geofence' | 'location' | 'rule' | 'sensorRule' | 'shipment'",
        resourceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'appId?': type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLabelsV4ResourceTypeResourceIdBatch: t.procedure
    .input(
      type({
        resourceType: "'device' | 'geofence' | 'location' | 'rule' | 'sensorRule' | 'shipment'",
        resourceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'appId?': type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
        labels: type({}).describe(
          'A map of key-value pairs where the key is the label key\nand the value is an array of label values.\n',
        ),
      }),
    )
    .output(
      type({
        'labels?': type({}).describe('An object containing label key-value pairs.'),
        resourceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n',
          ),
        'resourceType?': type(
          "'device' | 'geofence' | 'location' | 'rule' | 'sensorRule' | 'shipment'",
        ).describe('The resource type, for example "device", "geofence".'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLabelsV4ResourceTypeResourceIdKey: t.procedure
    .input(
      type({
        resourceType: "'device' | 'geofence' | 'location' | 'rule' | 'sensorRule' | 'shipment'",
        resourceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        key: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'appId?': type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLabelsV4ResourceTypeResourceIdKeyValue: t.procedure
    .input(
      type({
        resourceType: "'device' | 'geofence' | 'location' | 'rule' | 'sensorRule' | 'shipment'",
        resourceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        key: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        value: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'appId?': type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
      }),
    )
    .output(
      type({
        'labels?': type({}).describe('An object containing label key-value pairs.'),
        resourceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n',
          ),
        'resourceType?': type(
          "'device' | 'geofence' | 'location' | 'rule' | 'sensorRule' | 'shipment'",
        ).describe('The resource type, for example "device", "geofence".'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLabelsV4ResourceTypeResourceIdKeyValue: t.procedure
    .input(
      type({
        resourceType: "'device' | 'geofence' | 'location' | 'rule' | 'sensorRule' | 'shipment'",
        resourceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        key: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        value: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'appId?': type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
