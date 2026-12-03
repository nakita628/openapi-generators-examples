import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const registryHandler = new Hono()
  .get(
    '/registry/v2/devices/:deviceOrExternalId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceOrExternalId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({ description: 'Device ID of a provisioned device' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/registry/v2/devices/:deviceOrExternalId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceOrExternalId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({ description: 'Device ID of a provisioned device' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ),
          ),
          projectId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerAppId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ).annotate({
              description:
                "(Deprecated) Application identifier which specifies device owner's application to which the device is associated with.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/registry/v2/devices/:deviceOrExternalId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceOrExternalId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({ description: 'Device ID of a provisioned device' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/registry/v2/health', (c) => { throw new Error('Not implemented') })
  .get(
    '/registry/v2/licenses',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startIndex: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({ description: 'Start of returned block from a list. Default 0.' }),
          endIndex: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
            .annotate({ description: 'End of returned block from a list. Default 100.' }),
          projectIds: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
              }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({
                      description:
                        'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
                    }),
                  ).check(Schema.isMinLength(1), Schema.isMaxLength(20), Schema.isUnique()),
                ),
              ).annotate({ description: 'Project id list' }),
            ]),
          ),
          projectTypes: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['indoor', 'tracking', 'trackingAzure', 'lastmile']).annotate({
                description: 'Project type',
              }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Literals(['indoor', 'tracking', 'trackingAzure', 'lastmile']).annotate({
                      description: 'Project type',
                    }),
                  ).check(Schema.isMinLength(1), Schema.isMaxLength(4), Schema.isUnique()),
                ),
              ).annotate({ description: 'Project types array' }),
            ]),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/registry/v2/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/registry/v2/:appId/devices',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 8, {
              expected: 'a string of at least 8 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageToken: Schema.optionalKey(Schema.String),
          count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registry/v2/:appId/devices',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 8, {
              expected: 'a string of at least 8 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          autoclaim: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            count: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({ description: 'Number of device credentials requested' }),
          }).annotate({ jsonSchemaExamples: [{ count: 10 }] }),
          Schema.Struct({
            devices: Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({ description: 'The external ID for the device' }),
                ),
              }),
            ).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
          }).annotate({
            jsonSchemaExamples: [
              { devices: [{ id: 'my-first-device' }, { id: 'my-second-device' }] },
            ],
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registry/v2/:appId/licenseCount',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 8, {
              expected: 'a string of at least 8 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registry/v2/:appId/one-device',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 8, {
              expected: 'a string of at least 8 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          autoclaim: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registry/v2/:jobId/results',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageToken: Schema.optionalKey(Schema.String),
          count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registry/v2/:jobId/status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registry/v2/:trackingId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trackingId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/registry/v2/:trackingId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trackingId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registry/v4/resources/:resourceType/find',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceType: Schema.Literals([
            'device',
            'geofence',
            'location',
            'rule',
            'sensorRule',
            'shipment',
          ]),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageToken: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          projectId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            filters: Schema.Array(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({ key: Schema.Literals(['onlyShipments', 'onlyShipmentPlans']) }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['key'].includes(key)),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    key: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ).annotate({ description: 'aliasType|labelKey' }),
                    storage: Schema.Literals(['aliases', 'labels']),
                    value: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ).annotate({ description: 'value with wildcards' }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['key', 'storage', 'value'].includes(key)),
                  ),
                ),
              ]),
            ).check(Schema.isMinLength(1), Schema.isMaxLength(10)),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['filters'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
