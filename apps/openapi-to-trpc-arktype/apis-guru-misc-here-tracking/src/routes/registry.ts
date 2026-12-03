import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const registryRouter = t.router({
  getRegistryV2DevicesDeviceOrExternalId: t.procedure
    .input(
      type({
        deviceOrExternalId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Device ID of a provisioned device'),
        'appId?': type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
      }),
    )
    .output(
      type({
        trackingId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRegistryV2DevicesDeviceOrExternalId: t.procedure
    .input(
      type({
        deviceOrExternalId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Device ID of a provisioned device'),
        'appId?': type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        'ownerAppId?': type('string')
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
          .describe(
            "(Deprecated) Application identifier which specifies device owner's application to which the device is associated with.",
          ),
      }),
    )
    .output(
      type({
        trackingId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRegistryV2DevicesDeviceOrExternalId: t.procedure
    .input(
      type({
        deviceOrExternalId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Device ID of a provisioned device'),
        'appId?': type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistryV2Health: t.procedure
    .output(type({ 'message?': type('string').describe('Health status') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistryV2Licenses: t.procedure
    .input(
      type({
        'startIndex?': type('number.integer >= 0').describe(
          'Start of returned block from a list. Default 0.',
        ),
        'endIndex?': type('number.integer >= 0').describe(
          'End of returned block from a list. Default 100.',
        ),
        'projectIds?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
        ).or(
          type(
            type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe(
                  'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
                ),
            ).array(),
          )
            .and(type('1 <= unknown[] <= 20'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
            .describe('Project id list'),
        ),
        'projectTypes?': type(
          type("'indoor' | 'tracking' | 'trackingAzure' | 'lastmile'").describe('Project type'),
        ).or(
          type(
            type(
              type("'indoor' | 'tracking' | 'trackingAzure' | 'lastmile'").describe('Project type'),
            ).array(),
          )
            .and(type('1 <= unknown[] <= 4'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
            .describe('Project types array'),
        ),
      }),
    )
    .output(
      type({
        end: type('number.integer >= 0').describe(
          'End of returned block from a list. Default 100.',
        ),
        licenses: type(
          type({
            'appId?': type('string')
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
              .describe('A project application id.'),
            'expired?': type('boolean').describe('True if a license has expired.'),
            'expiryDate?': type('string').describe('A license expiration date.'),
            'features?': type('string[]').describe('Features supported by the license plan.'),
            'projectDescription?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
              )
              .describe('Project description'),
            'projectHrn?': type('string')
              .and(/^hrn:here.*$/)
              .describe('Project HRN'),
            'projectId?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe(
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
              ),
            'projectName?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Project name'),
            'quota?': type({
              'provisioning?': type('number').describe(
                'The number of devices that can still be provisioned.',
              ),
            }),
            'realm?': type('string').describe('Platform application realm.'),
            'type?': type("'evaluation' | 'commercial' | 'platformApp' | 'platform'").describe(
              'A license type.',
            ),
          }),
        )
          .array()
          .describe('Developer plan licenses for HERE Tracking'),
        start: type('number.integer >= 0').describe(
          'Start of returned block from a list. Default 0.',
        ),
        total: type('number.integer >= 0').describe(
          'Total number of elements that can be received with current query.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistryV2Version: t.procedure
    .output(
      type('unknown').describe(
        'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistryV2AppIdDevices: t.procedure
    .input(
      type({
        appId: type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
        'pageToken?': 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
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
              'appId?': type('string').describe(
                'Virtual device application ID, only present when the device is virtual',
              ),
              deviceId: type('string').describe('The provisioned device ID'),
              'externalId?': type('string').describe(
                'Virtual device external ID, only present when the device is virtual',
              ),
              timestamp: type('number.integer').describe(
                'Provisioning time in milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
              ),
              '+': 'reject',
            }),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegistryV2AppIdDevices: t.procedure
    .input(
      type({
        appId: type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
        'autoclaim?': 'boolean',
        body: type(
          type({
            count: type('number.integer >= 1 & number.integer <= 1000').describe(
              'Number of device credentials requested',
            ),
          }),
        ).or(
          type({
            devices: type(
              type(
                type({
                  'id?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('The external ID for the device'),
                }),
              ).array(),
            ).and(type('1 <= unknown[] <= 100')),
          }),
        ),
      }),
    )
    .output(
      type({
        jobId: type('string.uuid').describe(
          'The batch job ID, needed for subsequent requests. Valid for 24 hours.',
        ),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistryV2AppIdLicenseCount: t.procedure
    .input(
      type({
        appId: type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
      }),
    )
    .output(
      type({
        count: type('number >= 0').describe(
          'The number of created device licenses for given `appId`',
        ),
        updatedAt: type('string').describe('Timestamp of the last `count` update'),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegistryV2AppIdOneDevice: t.procedure
    .input(
      type({
        appId: type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
        'autoclaim?': 'boolean',
      }),
    )
    .output(
      type({
        deviceId: type('string').describe('A newly created device ID.'),
        'deviceSecret?': type('string').describe(
          'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
        ),
        'trackingId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
        '+': 'reject',
      }).describe('A JSON object containing the newly created device credentials'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistryV2JobIdResults: t.procedure
    .input(
      type({
        jobId: 'string.uuid',
        'pageToken?': 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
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
          'data?': type(
            type({
              deviceId: type('string').describe(
                'A newly created device ID. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
              ),
              'deviceSecret?': type('string').describe(
                'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
              ),
              'externalId?': type('string').describe(
                'Virtual device external ID, only present when provisioning virtual devices.',
              ),
              'trackingId?': type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe(
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                ),
              '+': 'reject',
            }).describe('A JSON object containing the newly created device credentials'),
          ).array(),
          'errors?': type(
            type({
              'error?': type({
                code: type('number.integer').describe('An HTTP status code'),
                'details?': type('unknown').describe(
                  'An optional object containing more information about the error',
                ),
                error: type('string').describe('An HTTP error description'),
                id: type('string.uuid').describe(
                  'An error ID that allows you to trace the error details',
                ),
                'message?': type('string').describe('Descriptive text that explains the error'),
              }),
              'id?': type('string').describe('ID for the device to which error occurred'),
            }),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistryV2JobIdStatus: t.procedure
    .input(type({ jobId: 'string.uuid' }))
    .output(
      type({
        percent: type('number >= 0 & number <= 100').describe(
          'The percentage of the job that was completed at the time of the request.',
        ),
        status: type("'started' | 'complete'").describe(
          'The status of the batch job. When the job status is `complete`, use the `/registry/v2/{jobId}/results` endpoint to get the device licenses',
        ),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistryV2TrackingId: t.procedure
    .input(
      type({
        trackingId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
        'appId?': type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
      }),
    )
    .output(
      type({
        'deviceId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Device ID of a provisioned device'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRegistryV2TrackingId: t.procedure
    .input(
      type({
        trackingId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
        'appId?': type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegistryV4ResourcesResourceTypeFind: t.procedure
    .input(
      type({
        resourceType: "'device' | 'geofence' | 'location' | 'rule' | 'sensorRule' | 'shipment'",
        'pageToken?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        filters: type(
          type(
            type(type({ key: "'onlyShipments' | 'onlyShipmentPlans'", '+': 'reject' })).or(
              type({
                key: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .describe('aliasType|labelKey'),
                storage: "'aliases' | 'labels'",
                value: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .describe('value with wildcards'),
                '+': 'reject',
              }),
            ),
          ).array(),
        ).and(type('1 <= unknown[] <= 10')),
      }),
    )
    .output(
      type({
        count: type('number.integer').describe('number of items returned in the response'),
        items: type(type({ resourceId: 'string' }).describe('matching resource id'))
          .array()
          .describe('Array of matching resource ids'),
        limit: type('number.integer').describe('number of items as specified in request'),
        'nextPageToken?': type('string').describe('token to fetch the next page'),
        total: type('number.integer').describe(
          'total number of items at the moment when the first page was requested',
        ),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
