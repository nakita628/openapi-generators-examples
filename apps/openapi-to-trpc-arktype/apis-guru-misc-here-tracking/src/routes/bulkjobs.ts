import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const bulkjobsRouter = t.router({
  getBulkjobsV4DeviceUploads: t.procedure
    .input(
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        'pageToken?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'type?': type("'create' | 'delete'").describe(
          'Type of bulk job (either `create` or `delete`)',
        ),
        'status?': type(
          type(
            "'pending' | 'ongoing' | 'completed' | 'failed' | 'cancelled' | 'acknowledged'",
          ).describe('Status of the bulk upload.'),
        ).or(
          type(
            type(
              "'pending' | 'ongoing' | 'completed' | 'failed' | 'cancelled' | 'acknowledged'",
            ).describe('Status of the bulk upload.'),
          ).array(),
        ),
      }),
    )
    .output(
      type({
        count: type('number.integer >= 0 & number.integer <= 100').describe(
          'Number of items returned in the response',
        ),
        items: type(
          type({
            jobId: type('string')
              .and(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .describe('Bulk upload job ID'),
            status: type(
              "'pending' | 'ongoing' | 'completed' | 'failed' | 'cancelled' | 'acknowledged'",
            ).describe('Status of the bulk upload.'),
            'type?': type("'create' | 'delete'").describe(
              'Type of bulk job (either `create` or `delete`)',
            ),
            '+': 'reject',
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
  postBulkjobsV4DeviceUploads: t.procedure
    .input(
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        'fileName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The name of the upload file.'),
        body: type(
          type(
            type(
              type(
                type(
                  type({
                    'areaBased?': type('boolean').describe(
                      'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                    ),
                    'distanceM?': type('number >= 0').describe(
                      'Send an update if the device has moved farther than the specified distance in meters',
                    ),
                    'geofences?': type(type(type('string.uuid').describe('Geofence ID')).array())
                      .and(type('unknown[] <= 10'))
                      .describe('Geofence IDs to be associated with the device'),
                    name: type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                      )
                      .describe('The name of the device. Must be unique within a project.'),
                    'rules?': type(
                      type(
                        type('string.uuid').describe('An ID of a rule or a sensor rule'),
                      ).array(),
                    )
                      .and(type('unknown[] <= 10'))
                      .describe('Rule or sensor rule IDs to be associated with the device'),
                    'sampleMs?': type('number >= 0').describe(
                      'The rate at which to sample signals in milliseconds',
                    ),
                    'sendMs?': type('number >= 0').describe(
                      'The rate at which to send sample results in milliseconds',
                    ),
                    'tags?': type(
                      type(
                        type('string').describe('Arbitrary tag to be assigned to the device'),
                      ).array(),
                    )
                      .and(type('unknown[] <= 10'))
                      .describe('Arbitrary tags to be assigned to the device'),
                    'type?': type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                      )
                      .describe(
                        'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                      ),
                    '+': 'reject',
                  }),
                ).or(
                  type({
                    'areaBased?': type('boolean').describe(
                      'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                    ),
                    deviceId: type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                      )
                      .describe('Device ID of a provisioned device'),
                    'distanceM?': type('number >= 0').describe(
                      'Send an update if the device has moved farther than the specified distance in meters',
                    ),
                    'geofences?': type(type(type('string.uuid').describe('Geofence ID')).array())
                      .and(type('unknown[] <= 10'))
                      .describe('Geofence IDs to be associated with the device'),
                    name: type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                      )
                      .describe('The name of the device. Must be unique within a project.'),
                    'rules?': type(
                      type(
                        type('string.uuid').describe('An ID of a rule or a sensor rule'),
                      ).array(),
                    )
                      .and(type('unknown[] <= 10'))
                      .describe('Rule or sensor rule IDs to be associated with the device'),
                    'sampleMs?': type('number >= 0').describe(
                      'The rate at which to sample signals in milliseconds',
                    ),
                    'sendMs?': type('number >= 0').describe(
                      'The rate at which to send sample results in milliseconds',
                    ),
                    'tags?': type(
                      type(
                        type('string').describe('Arbitrary tag to be assigned to the device'),
                      ).array(),
                    )
                      .and(type('unknown[] <= 10'))
                      .describe('Arbitrary tags to be assigned to the device'),
                    'type?': type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                      )
                      .describe(
                        'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                      ),
                    '+': 'reject',
                  }),
                ),
              ).or(
                type({
                  'areaBased?': type('boolean').describe(
                    'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                  ),
                  'distanceM?': type('number >= 0').describe(
                    'Send an update if the device has moved farther than the specified distance in meters',
                  ),
                  externalId: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe(
                      'Virtual device external ID, only present when the device is virtual',
                    ),
                  'geofences?': type(type(type('string.uuid').describe('Geofence ID')).array())
                    .and(type('unknown[] <= 10'))
                    .describe('Geofence IDs to be associated with the device'),
                  name: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('The name of the device. Must be unique within a project.'),
                  'rules?': type(
                    type(type('string.uuid').describe('An ID of a rule or a sensor rule')).array(),
                  )
                    .and(type('unknown[] <= 10'))
                    .describe('Rule or sensor rule IDs to be associated with the device'),
                  'sampleMs?': type('number >= 0').describe(
                    'The rate at which to sample signals in milliseconds',
                  ),
                  'sendMs?': type('number >= 0').describe(
                    'The rate at which to send sample results in milliseconds',
                  ),
                  'tags?': type(
                    type(
                      type('string').describe('Arbitrary tag to be assigned to the device'),
                    ).array(),
                  )
                    .and(type('unknown[] <= 10'))
                    .describe('Arbitrary tags to be assigned to the device'),
                  'type?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe(
                      'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                    ),
                  '+': 'reject',
                }),
              ),
            ).or(
              type({
                'areaBased?': type('boolean').describe(
                  'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                ),
                connectorId: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe('Identifier of the connector.'),
                'distanceM?': type('number >= 0').describe(
                  'Send an update if the device has moved farther than the specified distance in meters',
                ),
                externalDeviceId: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe('Identifier of the device on the external cloud.'),
                'geofences?': type(type(type('string.uuid').describe('Geofence ID')).array())
                  .and(type('unknown[] <= 10'))
                  .describe('Geofence IDs to be associated with the device'),
                name: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe('The name of the device. Must be unique within a project.'),
                'rules?': type(
                  type(type('string.uuid').describe('An ID of a rule or a sensor rule')).array(),
                )
                  .and(type('unknown[] <= 10'))
                  .describe('Rule or sensor rule IDs to be associated with the device'),
                'sampleMs?': type('number >= 0').describe(
                  'The rate at which to sample signals in milliseconds',
                ),
                'sendMs?': type('number >= 0').describe(
                  'The rate at which to send sample results in milliseconds',
                ),
                'tags?': type(
                  type(
                    type('string').describe('Arbitrary tag to be assigned to the device'),
                  ).array(),
                )
                  .and(type('unknown[] <= 10'))
                  .describe('Arbitrary tags to be assigned to the device'),
                'type?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe(
                    'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                  ),
                '+': 'reject',
              }),
            ),
          ).array(),
        ).or(
          type(
            type(
              type(
                type({
                  trackingId: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe(
                      'This is a unique ID associated with the device data in HERE Tracking.',
                    ),
                  'unclaimOnly?': type('boolean').describe(
                    'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
                  ),
                  '+': 'reject',
                }),
              ).or(
                type({
                  externalId: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe(
                      'Virtual device external ID, only present when the device is virtual',
                    ),
                  'unclaimOnly?': type('boolean').describe(
                    'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
                  ),
                  '+': 'reject',
                }),
              ),
            ).or(
              type({
                connectorId: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe('Identifier of the connector.'),
                externalDeviceId: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe('Identifier of the device on the external cloud.'),
                'removeFromConnectorOnly?': type('boolean').describe(
                  'If set to true, external device is only removed from the connector but the virtual device\nwill remain claimed and provisioned in Tracking Cloud. Can be true only when removing c2c\ndevice, i.e. when `externalDeviceId` and `connectorId` are provided.\n',
                ),
                'unclaimOnly?': type('boolean').describe(
                  'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
                ),
                '+': 'reject',
              }),
            ),
          ).array(),
        ),
      }),
    )
    .output(
      type({
        jobId: type('string')
          .and(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Bulk upload job ID'),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBulkjobsV4DeviceUploadsJobId: t.procedure
    .input(
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        jobId: type('string')
          .and(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Bulk upload job ID'),
        action: "'cancel' | 'acknowledge'",
      }),
    )
    .output(
      type({
        'status?': type(
          "'pending' | 'ongoing' | 'completed' | 'failed' | 'cancelled' | 'acknowledged'",
        ).describe('Status of the bulk upload.'),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkjobsV4DeviceUploadsJobIdResults: t.procedure
    .input(
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        jobId: type('string')
          .and(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Bulk upload job ID'),
        'pageToken?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(
      type({
        count: type('number.integer >= 0 & number.integer <= 100').describe(
          'Number of items returned in the response',
        ),
        items: type(
          type({
            'connectorId?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Identifier of the connector.'),
            'deviceId?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Device ID of a provisioned device'),
            'deviceSecret?': type('string').describe(
              'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
            ),
            'errors?': type(
              type({
                'code?': type('number.integer').describe('Error code'),
                'details?': type('string').describe('Error details'),
                'message?': type('string').describe('Error description'),
                '+': 'reject',
              }),
            ).array(),
            'externalDeviceId?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Identifier of the device on the external cloud.'),
            'externalId?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Virtual device external ID, only present when the device is virtual'),
            'name?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('The name of the device. Must be unique within a project.'),
            'trackingId?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe(
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
              ),
            '+': 'reject',
          }),
        ).array(),
        limit: type('number.integer >= 1 & number.integer <= 100').describe(
          'Maximum number of items as specified in request',
        ),
        'nextPageToken?': type('string').describe('Token to fetch the next page (if exists)'),
        status: type(
          "'pending' | 'ongoing' | 'completed' | 'failed' | 'cancelled' | 'acknowledged'",
        ).describe('Status of the bulk upload.'),
        'type?': type("'create' | 'delete'").describe(
          'Type of bulk job (either `create` or `delete`)',
        ),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkjobsV4DeviceUploadsJobIdStatus: t.procedure
    .input(
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        jobId: type('string')
          .and(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Bulk upload job ID'),
      }),
    )
    .output(
      type({
        failed: type('number.integer').describe(
          'The number of devices for which all planned upload operations failed.',
        ),
        'fileName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The name of the upload file.'),
        partiallySucceeded: type('number.integer').describe(
          'The number of devices for which some upload operations succeeded.',
        ),
        pending: type('number.integer').describe(
          'The number of devices that are still waiting upload operations to be done.',
        ),
        progress: type('number >= 0 & number <= 100').describe(
          'The percentage of the job that was completed at the time of the request.',
        ),
        status: type(
          "'pending' | 'ongoing' | 'completed' | 'failed' | 'cancelled' | 'acknowledged'",
        ).describe('Status of the bulk upload.'),
        succeeded: type('number.integer').describe(
          'The number of devices for which all planned upload operations succeeded.',
        ),
        total: type('number.integer').describe(
          'The total number of devices to be uploaded in this job.',
        ),
        'type?': type("'create' | 'delete'").describe(
          'Type of bulk job (either `create` or `delete`)',
        ),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkjobsV4Health: t.procedure
    .output(type({ 'message?': type('string').describe('Health status') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkjobsV4Version: t.procedure
    .output(
      type('unknown').describe(
        'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
