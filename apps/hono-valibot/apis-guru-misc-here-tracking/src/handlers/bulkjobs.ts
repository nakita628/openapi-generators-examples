import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const bulkjobsHandler = new Hono()
  .get(
    '/bulkjobs/v4/deviceUploads',
    sValidator(
      'query',
      v.object({
        projectId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        ),
        pageToken: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['create', 'delete']),
            v.description('Type of bulk job (either `create` or `delete`)'),
          ),
        ),
        status: v.optional(
          v.union([
            v.pipe(
              v.picklist([
                'pending',
                'ongoing',
                'completed',
                'failed',
                'cancelled',
                'acknowledged',
              ]),
              v.description('Status of the bulk upload.'),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.picklist([
                    'pending',
                    'ongoing',
                    'completed',
                    'failed',
                    'cancelled',
                    'acknowledged',
                  ]),
                  v.description('Status of the bulk upload.'),
                ),
              ),
            ),
          ]),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bulkjobs/v4/deviceUploads',
    sValidator(
      'query',
      v.partial(
        v.object({
          projectId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
          fileName: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('The name of the upload file.'),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.union([
        v.array(
          v.union([
            v.strictObject({
              areaBased: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                ),
              ),
              distanceM: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.minValue(0)),
                  v.description(
                    'Send an update if the device has moved farther than the specified distance in meters',
                  ),
                ),
              ),
              geofences: v.optional(
                v.pipe(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                          ),
                        ),
                        v.description('Geofence ID'),
                      ),
                    ),
                    v.maxLength(10),
                  ),
                  v.description('Geofence IDs to be associated with the device'),
                ),
              ),
              name: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description('The name of the device. Must be unique within a project.'),
              ),
              rules: v.optional(
                v.pipe(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                          ),
                        ),
                        v.description('An ID of a rule or a sensor rule'),
                      ),
                    ),
                    v.maxLength(10),
                  ),
                  v.description('Rule or sensor rule IDs to be associated with the device'),
                ),
              ),
              sampleMs: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.minValue(0)),
                  v.description('The rate at which to sample signals in milliseconds'),
                ),
              ),
              sendMs: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.minValue(0)),
                  v.description('The rate at which to send sample results in milliseconds'),
                ),
              ),
              tags: v.optional(
                v.pipe(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.string(),
                        v.description('Arbitrary tag to be assigned to the device'),
                      ),
                    ),
                    v.maxLength(10),
                  ),
                  v.description('Arbitrary tags to be assigned to the device'),
                ),
              ),
              type: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                  v.description(
                    'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                  ),
                ),
              ),
            }),
            v.strictObject({
              areaBased: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                ),
              ),
              deviceId: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description('Device ID of a provisioned device'),
              ),
              distanceM: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.minValue(0)),
                  v.description(
                    'Send an update if the device has moved farther than the specified distance in meters',
                  ),
                ),
              ),
              geofences: v.optional(
                v.pipe(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                          ),
                        ),
                        v.description('Geofence ID'),
                      ),
                    ),
                    v.maxLength(10),
                  ),
                  v.description('Geofence IDs to be associated with the device'),
                ),
              ),
              name: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description('The name of the device. Must be unique within a project.'),
              ),
              rules: v.optional(
                v.pipe(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                          ),
                        ),
                        v.description('An ID of a rule or a sensor rule'),
                      ),
                    ),
                    v.maxLength(10),
                  ),
                  v.description('Rule or sensor rule IDs to be associated with the device'),
                ),
              ),
              sampleMs: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.minValue(0)),
                  v.description('The rate at which to sample signals in milliseconds'),
                ),
              ),
              sendMs: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.minValue(0)),
                  v.description('The rate at which to send sample results in milliseconds'),
                ),
              ),
              tags: v.optional(
                v.pipe(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.string(),
                        v.description('Arbitrary tag to be assigned to the device'),
                      ),
                    ),
                    v.maxLength(10),
                  ),
                  v.description('Arbitrary tags to be assigned to the device'),
                ),
              ),
              type: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                  v.description(
                    'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                  ),
                ),
              ),
            }),
            v.strictObject({
              areaBased: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                ),
              ),
              distanceM: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.minValue(0)),
                  v.description(
                    'Send an update if the device has moved farther than the specified distance in meters',
                  ),
                ),
              ),
              externalId: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description(
                  'Virtual device external ID, only present when the device is virtual',
                ),
              ),
              geofences: v.optional(
                v.pipe(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                          ),
                        ),
                        v.description('Geofence ID'),
                      ),
                    ),
                    v.maxLength(10),
                  ),
                  v.description('Geofence IDs to be associated with the device'),
                ),
              ),
              name: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description('The name of the device. Must be unique within a project.'),
              ),
              rules: v.optional(
                v.pipe(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                          ),
                        ),
                        v.description('An ID of a rule or a sensor rule'),
                      ),
                    ),
                    v.maxLength(10),
                  ),
                  v.description('Rule or sensor rule IDs to be associated with the device'),
                ),
              ),
              sampleMs: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.minValue(0)),
                  v.description('The rate at which to sample signals in milliseconds'),
                ),
              ),
              sendMs: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.minValue(0)),
                  v.description('The rate at which to send sample results in milliseconds'),
                ),
              ),
              tags: v.optional(
                v.pipe(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.string(),
                        v.description('Arbitrary tag to be assigned to the device'),
                      ),
                    ),
                    v.maxLength(10),
                  ),
                  v.description('Arbitrary tags to be assigned to the device'),
                ),
              ),
              type: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                  v.description(
                    'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                  ),
                ),
              ),
            }),
            v.strictObject({
              areaBased: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                ),
              ),
              connectorId: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description('Identifier of the connector.'),
              ),
              distanceM: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.minValue(0)),
                  v.description(
                    'Send an update if the device has moved farther than the specified distance in meters',
                  ),
                ),
              ),
              externalDeviceId: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description('Identifier of the device on the external cloud.'),
              ),
              geofences: v.optional(
                v.pipe(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                          ),
                        ),
                        v.description('Geofence ID'),
                      ),
                    ),
                    v.maxLength(10),
                  ),
                  v.description('Geofence IDs to be associated with the device'),
                ),
              ),
              name: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description('The name of the device. Must be unique within a project.'),
              ),
              rules: v.optional(
                v.pipe(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                          ),
                        ),
                        v.description('An ID of a rule or a sensor rule'),
                      ),
                    ),
                    v.maxLength(10),
                  ),
                  v.description('Rule or sensor rule IDs to be associated with the device'),
                ),
              ),
              sampleMs: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.minValue(0)),
                  v.description('The rate at which to sample signals in milliseconds'),
                ),
              ),
              sendMs: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.minValue(0)),
                  v.description('The rate at which to send sample results in milliseconds'),
                ),
              ),
              tags: v.optional(
                v.pipe(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.string(),
                        v.description('Arbitrary tag to be assigned to the device'),
                      ),
                    ),
                    v.maxLength(10),
                  ),
                  v.description('Arbitrary tags to be assigned to the device'),
                ),
              ),
              type: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                  v.description(
                    'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                  ),
                ),
              ),
            }),
          ]),
        ),
        v.array(
          v.union([
            v.strictObject({
              trackingId: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description(
                  'This is a unique ID associated with the device data in HERE Tracking.',
                ),
              ),
              unclaimOnly: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
                ),
              ),
            }),
            v.strictObject({
              externalId: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description(
                  'Virtual device external ID, only present when the device is virtual',
                ),
              ),
              unclaimOnly: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
                ),
              ),
            }),
            v.strictObject({
              connectorId: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description('Identifier of the connector.'),
              ),
              externalDeviceId: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description('Identifier of the device on the external cloud.'),
              ),
              removeFromConnectorOnly: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'If set to true, external device is only removed from the connector but the virtual device\nwill remain claimed and provisioned in Tracking Cloud. Can be true only when removing c2c\ndevice, i.e. when `externalDeviceId` and `connectorId` are provided.\n',
                ),
              ),
              unclaimOnly: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
                ),
              ),
            }),
          ]),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/bulkjobs/v4/deviceUploads/:jobId',
    sValidator(
      'param',
      v.object({
        jobId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Bulk upload job ID'),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          projectId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', v.strictObject({ action: v.picklist(['cancel', 'acknowledge']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bulkjobs/v4/deviceUploads/:jobId/results',
    sValidator(
      'param',
      v.object({
        jobId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Bulk upload job ID'),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        projectId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        ),
        pageToken: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bulkjobs/v4/deviceUploads/:jobId/status',
    sValidator(
      'param',
      v.object({
        jobId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Bulk upload job ID'),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          projectId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/bulkjobs/v4/health', (c) => { throw new Error('Not implemented') })
  .get('/bulkjobs/v4/version', (c) => { throw new Error('Not implemented') })
