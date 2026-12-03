import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const bulkjobsHandler = new Hono()
  .get(
    '/bulkjobs/v4/deviceUploads',
    sValidator(
      'query',
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        'pageToken?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'type?': type("'create' | 'delete'").describe(
          'Type of bulk job (either `create` or `delete`)',
        ),
        'status?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type(
              "'pending' | 'ongoing' | 'completed' | 'failed' | 'cancelled' | 'acknowledged'",
            ).describe('Status of the bulk upload.'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type(
                  "'pending' | 'ongoing' | 'completed' | 'failed' | 'cancelled' | 'acknowledged'",
                ).describe('Status of the bulk upload.'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bulkjobs/v4/deviceUploads',
    sValidator(
      'query',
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
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    sValidator(
      'json',
      type(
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
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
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
                  .describe('Virtual device external ID, only present when the device is virtual'),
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
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('Identifier of the connector.'),
              'distanceM?': type('number >= 0').describe(
                'Send an update if the device has moved farther than the specified distance in meters',
              ),
              externalDeviceId: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('Identifier of the device on the external cloud.'),
              'geofences?': type(type(type('string.uuid').describe('Geofence ID')).array())
                .and(type('unknown[] <= 10'))
                .describe('Geofence IDs to be associated with the device'),
              name: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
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
                type(type('string').describe('Arbitrary tag to be assigned to the device')).array(),
              )
                .and(type('unknown[] <= 10'))
                .describe('Arbitrary tags to be assigned to the device'),
              'type?': type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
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
                  .describe('Virtual device external ID, only present when the device is virtual'),
                'unclaimOnly?': type('boolean').describe(
                  'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
                ),
                '+': 'reject',
              }),
            ),
          ).or(
            type({
              connectorId: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('Identifier of the connector.'),
              externalDeviceId: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/bulkjobs/v4/deviceUploads/:jobId',
    sValidator(
      'param',
      type({
        jobId: type('string')
          .and(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Bulk upload job ID'),
      }),
    ),
    sValidator(
      'query',
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    sValidator('json', type({ action: "'cancel' | 'acknowledge'", '+': 'reject' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bulkjobs/v4/deviceUploads/:jobId/results',
    sValidator(
      'param',
      type({
        jobId: type('string')
          .and(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Bulk upload job ID'),
      }),
    ),
    sValidator(
      'query',
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        'pageToken?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bulkjobs/v4/deviceUploads/:jobId/status',
    sValidator(
      'param',
      type({
        jobId: type('string')
          .and(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Bulk upload job ID'),
      }),
    ),
    sValidator(
      'query',
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/bulkjobs/v4/health', (c) => { throw new Error('Not implemented') })
  .get('/bulkjobs/v4/version', (c) => { throw new Error('Not implemented') })
