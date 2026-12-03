import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const bulkjobsHandler = new Hono()
  .get(
    '/bulkjobs/v4/deviceUploads',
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
        pageToken: Type.Optional(Type.String()),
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
        type: Type.Optional(
          Type.Union([Type.Literal('create'), Type.Literal('delete')], {
            description: 'Type of bulk job (either `create` or `delete`)',
          }),
        ),
        status: Type.Optional(
          Type.Union([
            Type.Union(
              [
                Type.Literal('pending'),
                Type.Literal('ongoing'),
                Type.Literal('completed'),
                Type.Literal('failed'),
                Type.Literal('cancelled'),
                Type.Literal('acknowledged'),
              ],
              { description: 'Status of the bulk upload.' },
            ),
            Type.Array(
              Type.Union(
                [
                  Type.Literal('pending'),
                  Type.Literal('ongoing'),
                  Type.Literal('completed'),
                  Type.Literal('failed'),
                  Type.Literal('cancelled'),
                  Type.Literal('acknowledged'),
                ],
                { description: 'Status of the bulk upload.' },
              ),
            ),
          ]),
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
    '/bulkjobs/v4/deviceUploads',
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
        fileName: Type.Optional(
          Type.String({ minLength: 1, maxLength: 50, description: 'The name of the upload file.' }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Array(
          Type.Union([
            Type.Object(
              {
                areaBased: Type.Optional(
                  Type.Boolean({
                    description:
                      'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                    default: false,
                  }),
                ),
                distanceM: Type.Optional(
                  Type.Number({
                    minimum: 0,
                    description:
                      'Send an update if the device has moved farther than the specified distance in meters',
                  }),
                ),
                geofences: Type.Optional(
                  Type.Array(Type.String({ format: 'uuid', description: 'Geofence ID' }), {
                    maxItems: 10,
                    description: 'Geofence IDs to be associated with the device',
                  }),
                ),
                name: Type.String({
                  minLength: 1,
                  maxLength: 50,
                  description: 'The name of the device. Must be unique within a project.',
                }),
                rules: Type.Optional(
                  Type.Array(
                    Type.String({
                      format: 'uuid',
                      description: 'An ID of a rule or a sensor rule',
                    }),
                    {
                      maxItems: 10,
                      description: 'Rule or sensor rule IDs to be associated with the device',
                    },
                  ),
                ),
                sampleMs: Type.Optional(
                  Type.Number({
                    minimum: 0,
                    description: 'The rate at which to sample signals in milliseconds',
                  }),
                ),
                sendMs: Type.Optional(
                  Type.Number({
                    minimum: 0,
                    description: 'The rate at which to send sample results in milliseconds',
                  }),
                ),
                tags: Type.Optional(
                  Type.Array(
                    Type.String({ description: 'Arbitrary tag to be assigned to the device' }),
                    { maxItems: 10, description: 'Arbitrary tags to be assigned to the device' },
                  ),
                ),
                type: Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 50,
                    description:
                      'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
            Type.Object(
              {
                areaBased: Type.Optional(
                  Type.Boolean({
                    description:
                      'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                    default: false,
                  }),
                ),
                deviceId: Type.String({
                  minLength: 1,
                  maxLength: 50,
                  description: 'Device ID of a provisioned device',
                }),
                distanceM: Type.Optional(
                  Type.Number({
                    minimum: 0,
                    description:
                      'Send an update if the device has moved farther than the specified distance in meters',
                  }),
                ),
                geofences: Type.Optional(
                  Type.Array(Type.String({ format: 'uuid', description: 'Geofence ID' }), {
                    maxItems: 10,
                    description: 'Geofence IDs to be associated with the device',
                  }),
                ),
                name: Type.String({
                  minLength: 1,
                  maxLength: 50,
                  description: 'The name of the device. Must be unique within a project.',
                }),
                rules: Type.Optional(
                  Type.Array(
                    Type.String({
                      format: 'uuid',
                      description: 'An ID of a rule or a sensor rule',
                    }),
                    {
                      maxItems: 10,
                      description: 'Rule or sensor rule IDs to be associated with the device',
                    },
                  ),
                ),
                sampleMs: Type.Optional(
                  Type.Number({
                    minimum: 0,
                    description: 'The rate at which to sample signals in milliseconds',
                  }),
                ),
                sendMs: Type.Optional(
                  Type.Number({
                    minimum: 0,
                    description: 'The rate at which to send sample results in milliseconds',
                  }),
                ),
                tags: Type.Optional(
                  Type.Array(
                    Type.String({ description: 'Arbitrary tag to be assigned to the device' }),
                    { maxItems: 10, description: 'Arbitrary tags to be assigned to the device' },
                  ),
                ),
                type: Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 50,
                    description:
                      'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
            Type.Object(
              {
                areaBased: Type.Optional(
                  Type.Boolean({
                    description:
                      'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                    default: false,
                  }),
                ),
                distanceM: Type.Optional(
                  Type.Number({
                    minimum: 0,
                    description:
                      'Send an update if the device has moved farther than the specified distance in meters',
                  }),
                ),
                externalId: Type.String({
                  minLength: 1,
                  maxLength: 50,
                  description:
                    'Virtual device external ID, only present when the device is virtual',
                }),
                geofences: Type.Optional(
                  Type.Array(Type.String({ format: 'uuid', description: 'Geofence ID' }), {
                    maxItems: 10,
                    description: 'Geofence IDs to be associated with the device',
                  }),
                ),
                name: Type.String({
                  minLength: 1,
                  maxLength: 50,
                  description: 'The name of the device. Must be unique within a project.',
                }),
                rules: Type.Optional(
                  Type.Array(
                    Type.String({
                      format: 'uuid',
                      description: 'An ID of a rule or a sensor rule',
                    }),
                    {
                      maxItems: 10,
                      description: 'Rule or sensor rule IDs to be associated with the device',
                    },
                  ),
                ),
                sampleMs: Type.Optional(
                  Type.Number({
                    minimum: 0,
                    description: 'The rate at which to sample signals in milliseconds',
                  }),
                ),
                sendMs: Type.Optional(
                  Type.Number({
                    minimum: 0,
                    description: 'The rate at which to send sample results in milliseconds',
                  }),
                ),
                tags: Type.Optional(
                  Type.Array(
                    Type.String({ description: 'Arbitrary tag to be assigned to the device' }),
                    { maxItems: 10, description: 'Arbitrary tags to be assigned to the device' },
                  ),
                ),
                type: Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 50,
                    description:
                      'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
            Type.Object(
              {
                areaBased: Type.Optional(
                  Type.Boolean({
                    description:
                      'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                    default: false,
                  }),
                ),
                connectorId: Type.String({
                  minLength: 1,
                  maxLength: 50,
                  description: 'Identifier of the connector.',
                }),
                distanceM: Type.Optional(
                  Type.Number({
                    minimum: 0,
                    description:
                      'Send an update if the device has moved farther than the specified distance in meters',
                  }),
                ),
                externalDeviceId: Type.String({
                  minLength: 1,
                  maxLength: 50,
                  description: 'Identifier of the device on the external cloud.',
                }),
                geofences: Type.Optional(
                  Type.Array(Type.String({ format: 'uuid', description: 'Geofence ID' }), {
                    maxItems: 10,
                    description: 'Geofence IDs to be associated with the device',
                  }),
                ),
                name: Type.String({
                  minLength: 1,
                  maxLength: 50,
                  description: 'The name of the device. Must be unique within a project.',
                }),
                rules: Type.Optional(
                  Type.Array(
                    Type.String({
                      format: 'uuid',
                      description: 'An ID of a rule or a sensor rule',
                    }),
                    {
                      maxItems: 10,
                      description: 'Rule or sensor rule IDs to be associated with the device',
                    },
                  ),
                ),
                sampleMs: Type.Optional(
                  Type.Number({
                    minimum: 0,
                    description: 'The rate at which to sample signals in milliseconds',
                  }),
                ),
                sendMs: Type.Optional(
                  Type.Number({
                    minimum: 0,
                    description: 'The rate at which to send sample results in milliseconds',
                  }),
                ),
                tags: Type.Optional(
                  Type.Array(
                    Type.String({ description: 'Arbitrary tag to be assigned to the device' }),
                    { maxItems: 10, description: 'Arbitrary tags to be assigned to the device' },
                  ),
                ),
                type: Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 50,
                    description:
                      'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
          ]),
        ),
        Type.Array(
          Type.Union([
            Type.Object(
              {
                trackingId: Type.String({
                  minLength: 1,
                  maxLength: 50,
                  description:
                    'This is a unique ID associated with the device data in HERE Tracking.',
                }),
                unclaimOnly: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
                    default: false,
                  }),
                ),
              },
              { additionalProperties: false },
            ),
            Type.Object(
              {
                externalId: Type.String({
                  minLength: 1,
                  maxLength: 50,
                  description:
                    'Virtual device external ID, only present when the device is virtual',
                }),
                unclaimOnly: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
                    default: false,
                  }),
                ),
              },
              { additionalProperties: false },
            ),
            Type.Object(
              {
                connectorId: Type.String({
                  minLength: 1,
                  maxLength: 50,
                  description: 'Identifier of the connector.',
                }),
                externalDeviceId: Type.String({
                  minLength: 1,
                  maxLength: 50,
                  description: 'Identifier of the device on the external cloud.',
                }),
                removeFromConnectorOnly: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to true, external device is only removed from the connector but the virtual device\nwill remain claimed and provisioned in Tracking Cloud. Can be true only when removing c2c\ndevice, i.e. when `externalDeviceId` and `connectorId` are provided.\n',
                    default: false,
                  }),
                ),
                unclaimOnly: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
                    default: false,
                  }),
                ),
              },
              { additionalProperties: false },
            ),
          ]),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/bulkjobs/v4/deviceUploads/:jobId',
    tbValidator(
      'param',
      Type.Object({
        jobId: Type.String({
          pattern: '^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
          description: 'Bulk upload job ID',
        }),
      }),
    ),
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
      Type.Object(
        { action: Type.Union([Type.Literal('cancel'), Type.Literal('acknowledge')]) },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bulkjobs/v4/deviceUploads/:jobId/results',
    tbValidator(
      'param',
      Type.Object({
        jobId: Type.String({
          pattern: '^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
          description: 'Bulk upload job ID',
        }),
      }),
    ),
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
        pageToken: Type.Optional(Type.String()),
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
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bulkjobs/v4/deviceUploads/:jobId/status',
    tbValidator(
      'param',
      Type.Object({
        jobId: Type.String({
          pattern: '^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
          description: 'Bulk upload job ID',
        }),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get('/bulkjobs/v4/health', (c) => { throw new Error('Not implemented') })
  .get('/bulkjobs/v4/version', (c) => { throw new Error('Not implemented') })
