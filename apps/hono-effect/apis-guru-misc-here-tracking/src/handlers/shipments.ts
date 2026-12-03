import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const shipmentsHandler = new Hono()
  .get(
    '/shipments/v4',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          status: Schema.optionalKey(
            Schema.Literals(['pending', 'ongoing', 'completed', 'cancelled']),
          ),
          startedBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          startedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          endedBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          endedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
          shipmentPlanId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ description: 'Shipment plan ID' }),
          ),
          shipmentId: Schema.optionalKey(Schema.String),
          isSubShipment: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          createdBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          createdAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          sort: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(shipmentId|name|status|startedAt|createdAt|endedAt|providedEtd|providedEta|calculatedEtd):(asc|desc)$/,
                ),
              ),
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
                      Schema.isPattern(
                        /^(shipmentId|name|status|startedAt|createdAt|endedAt|providedEtd|providedEta|calculatedEtd):(asc|desc)$/,
                      ),
                    ),
                  ),
                ),
              ),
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
  .post(
    '/shipments/v4',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              autoStart: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(true)),
              ).annotate({
                description:
                  'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
              }),
              description: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1000, {
                    expected: 'a string of at most 1000 characters',
                  }),
                ).annotate({ description: 'Description of the shipment' }),
              ),
              name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'Name of the shipment' }),
              ),
              providedEta: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({ description: 'ETA for the shipment' }),
              ),
              providedEtd: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({ description: 'ETD for the shipment' }),
              ),
              ruleIds: Schema.optionalKey(
                Schema.Array(
                  Schema.String.check(Schema.isUUID()).annotate({
                    description: 'Must be a valid UUIDv4.\n',
                  }),
                )
                  .check(Schema.isMaxLength(10))
                  .annotate({ description: 'Array of `ruleId`s to associate with the shipment' }),
              ),
              segments: Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    description: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 1000, {
                          expected: 'a string of at most 1000 characters',
                        }),
                      ).annotate({ description: 'Description of the segment' }),
                    ),
                    destination: Schema.String.check(
                      Schema.isPattern(
                        /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      ),
                    ).annotate({ description: 'Destination location of this segment' }),
                    name: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 50, {
                          expected: 'a string of at most 50 characters',
                        }),
                      ).annotate({ description: 'Name of the segment' }),
                    ),
                    origin: Schema.String.check(
                      Schema.isPattern(
                        /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      ),
                    ).annotate({ description: 'Origin location of this segment' }),
                    providedEta: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'ETA for the segment' }),
                    ),
                    providedEtd: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'ETD for the segment' }),
                    ),
                    trackingId: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 50, {
                          expected: 'a string of at most 50 characters',
                        }),
                      ).annotate({
                        description:
                          'ID of the tracking device that produces data for this segment',
                      }),
                    ),
                    transportMode: Schema.Literals([
                      'car',
                      'truck',
                      'sea',
                      'air',
                      'undefined',
                    ]).annotate({ description: 'Transport mode of the segment' }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'description',
                          'destination',
                          'name',
                          'origin',
                          'providedEta',
                          'providedEtd',
                          'trackingId',
                          'transportMode',
                        ].includes(key),
                      ),
                    ),
                  )
                  .annotate({
                    description: 'A segment of a shipment.',
                    jsonSchemaExamples: [
                      {
                        description: 'From factory to port',
                        destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                        name: 'Truck transport',
                        origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                        trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                        transportMode: 'truck',
                      },
                    ],
                  }),
              )
                .check(Schema.isMinLength(1), Schema.isMaxLength(20))
                .annotate({
                  description:
                    'Array of objects each defining the origin and destination of the segment',
                }),
              subShipment: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(false)),
              ).annotate({ description: 'Flag telling if shipment is a subShipment.' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'autoStart',
                    'description',
                    'name',
                    'providedEta',
                    'providedEtd',
                    'ruleIds',
                    'segments',
                    'subShipment',
                  ].includes(key),
                ),
              ),
            )
            .annotate({
              description: 'Body for creating a shipment',
              jsonSchemaExamples: [
                {
                  autoStart: true,
                  description: 'A shipment consisting of four segments',
                  name: 'From Portugal to Panama',
                  ruleIds: [
                    '712dde2c-20e6-4903-82f1-0beb0dd9e4bd',
                    '6d1da24b-5187-42ab-9eb5-1e43c61b6bae',
                  ],
                  segments: [
                    {
                      description: 'From factory to port',
                      destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                      name: 'Truck transport',
                      origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                      trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                      transportMode: 'truck',
                    },
                    {
                      description: 'From port to another port',
                      destination: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                      name: 'Marine transport',
                      origin: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                      trackingId: 'VRTR-8b9fd950-ce19-4aaf-98d5-840a76652658',
                      transportMode: 'sea',
                    },
                    {
                      description: 'From port to storage',
                      destination: 'LOC-733deb91-efa3-41b6-9003-92845866b511',
                      name: 'Truck transport',
                      origin: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                      trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                      transportMode: 'truck',
                    },
                  ],
                  subShipment: false,
                },
              ],
            }),
          Schema.StructWithRest(
            Schema.Struct({
              shipmentDeparture: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'ETD of the shipment instance. Used to calculate the ETDs and ETAs of all the segments based on the segment durations defined in the plan.',
                }),
              ),
              shipmentPlanId: Schema.String.check(
                Schema.isPattern(
                  /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                ),
              ).annotate({ description: 'Shipment plan ID' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['shipmentDeparture', 'shipmentPlanId'].includes(key),
                ),
              ),
            )
            .annotate({
              description: 'Create shipment from an existing shipment plan',
              jsonSchemaExamples: [
                {
                  shipmentDeparture: '2020-10-23T11:40:01Z',
                  shipmentPlanId: 'SHPP-cfd35027-720f-4196-849b-6e97028b66bd',
                },
              ],
            }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shipments/v4',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
        Schema.Struct({
          'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          'x-confirm': Schema.Literal('true'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/shipments/v4/health', (c) => { throw new Error('Not implemented') })
  .get(
    '/shipments/v4/plans',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          name: Schema.optionalKey(Schema.String),
          shipmentPlanId: Schema.optionalKey(Schema.String),
          locationId: Schema.optionalKey(Schema.String),
          createdBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          createdAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          isSubShipment: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          sort: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^(shipmentPlanId|name|createdAt):(asc|desc)$/)),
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
                      Schema.isPattern(/^(shipmentPlanId|name|createdAt):(asc|desc)$/),
                    ),
                  ),
                ),
              ),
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
  .post(
    '/shipments/v4/plans',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              autoStart: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(true)),
              ).annotate({
                description:
                  'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
              }),
              description: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1000, {
                    expected: 'a string of at most 1000 characters',
                  }),
                ).annotate({ description: 'Description of the shipment' }),
              ),
              name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'Name of the shipment' }),
              ),
              ruleIds: Schema.optionalKey(
                Schema.Array(
                  Schema.String.check(Schema.isUUID()).annotate({
                    description: 'Must be a valid UUIDv4.\n',
                  }),
                )
                  .check(Schema.isMaxLength(10))
                  .annotate({ description: 'Array of `ruleId`s to associate with the shipment' }),
              ),
              segments: Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    description: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 1000, {
                          expected: 'a string of at most 1000 characters',
                        }),
                      ).annotate({ description: 'Description of the segment' }),
                    ),
                    destination: Schema.String.check(
                      Schema.isPattern(
                        /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      ),
                    ).annotate({ description: 'Destination location of this segment' }),
                    durationS: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0),
                      ).annotate({ description: 'Segment duration in seconds.' }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 50, {
                          expected: 'a string of at most 50 characters',
                        }),
                      ).annotate({ description: 'Name of the segment' }),
                    ),
                    origin: Schema.String.check(
                      Schema.isPattern(
                        /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      ),
                    ).annotate({ description: 'Origin location of this segment' }),
                    trackingId: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 50, {
                          expected: 'a string of at most 50 characters',
                        }),
                      ).annotate({
                        description:
                          'ID of the tracking device that produces data for this segment',
                      }),
                    ),
                    transportMode: Schema.Literals([
                      'car',
                      'truck',
                      'sea',
                      'air',
                      'undefined',
                    ]).annotate({ description: 'Transport mode of the segment' }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'description',
                          'destination',
                          'durationS',
                          'name',
                          'origin',
                          'trackingId',
                          'transportMode',
                        ].includes(key),
                      ),
                    ),
                  )
                  .annotate({
                    description: 'A segment of a shipment.',
                    jsonSchemaExamples: [
                      {
                        description: 'From factory to port',
                        destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                        durationS: 28800,
                        name: 'Truck transport',
                        origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                        trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                        transportMode: 'truck',
                      },
                    ],
                  }),
              )
                .check(Schema.isMinLength(1), Schema.isMaxLength(20))
                .annotate({
                  description:
                    'Array of objects each defining the origin and destination of the segment',
                }),
              subShipment: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(false)),
              ).annotate({ description: 'Flag telling if shipment is a subShipment.' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'autoStart',
                    'description',
                    'name',
                    'ruleIds',
                    'segments',
                    'subShipment',
                  ].includes(key),
                ),
              ),
            )
            .annotate({
              jsonSchemaExamples: [
                {
                  autoStart: true,
                  description: 'A shipment consisting of four segments',
                  name: 'From Portugal to Panama',
                  segments: [
                    {
                      description: 'From factory to port',
                      destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                      durationS: 10800,
                      name: 'Truck transport',
                      origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                      trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                      transportMode: 'truck',
                    },
                    {
                      description: 'From port to another port',
                      destination: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                      durationS: 129600,
                      name: 'Marine transport',
                      origin: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                      trackingId: 'VRTR-8b9fd950-ce19-4aaf-98d5-840a76652658',
                      transportMode: 'sea',
                    },
                    {
                      description: 'From port to storage',
                      destination: 'LOC-733deb91-efa3-41b6-9003-92845866b511',
                      durationS: 7200,
                      name: 'Truck transport',
                      origin: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                      trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                      transportMode: 'truck',
                    },
                  ],
                  subShipment: false,
                },
              ],
            }),
          Schema.StructWithRest(
            Schema.Struct({
              options: Schema.Struct({
                calculateDurationsFrom: Schema.optionalKey(
                  Schema.Literals(['actuals', 'providedEstimate', 'calculatedEstimate']).annotate({
                    description:
                      'If defined, the durations of the segments in the plan will be based on the durations of the segments of the provided shipment',
                  }),
                ),
                copyTrackingIds: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({
                  description:
                    'If set to `true`, trackingIds in the segments of the provided shipment are copied to the plan',
                }),
              }).annotate({ description: 'Optional parameters for plan creation' }),
              shipmentId: Schema.String.check(
                Schema.isPattern(
                  /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                ),
              ).annotate({ description: 'Shipment ID' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['options', 'shipmentId'].includes(key)),
              ),
            )
            .annotate({
              jsonSchemaExamples: [
                {
                  options: { calculateDurationsFrom: 'actuals', copyTrackingIds: true },
                  shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001',
                },
              ],
            }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shipments/v4/plans',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
        Schema.Struct({
          'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          'x-confirm': Schema.Literal('true'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipments/v4/plans/:shipmentPlanId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shipmentPlanId: Schema.String.check(
            Schema.isPattern(
              /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Shipment plan ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shipments/v4/plans/:shipmentPlanId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shipmentPlanId: Schema.String.check(
            Schema.isPattern(
              /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Shipment plan ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/shipments/v4/plans/:shipmentPlanId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shipmentPlanId: Schema.String.check(
            Schema.isPattern(
              /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Shipment plan ID' }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            autoStart: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
              }),
            ),
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({ description: 'Description of the shipment' }),
            ),
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'Name of the shipment' }),
            ),
            ruleIds: Schema.optionalKey(
              Schema.Array(
                Schema.String.check(Schema.isUUID()).annotate({
                  description: 'Must be a valid UUIDv4.\n',
                }),
              )
                .check(Schema.isMaxLength(10))
                .annotate({ description: 'Array of `ruleId`s to associate with the shipment' }),
            ),
            subShipment: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Flag telling if shipment is a subShipment.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['autoStart', 'description', 'name', 'ruleIds', 'subShipment'].includes(key),
              ),
            ),
          )
          .annotate({ description: 'Body for updating a shipment plan' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipments/v4/plans/:shipmentPlanId/:segmentPlanId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shipmentPlanId: Schema.String.check(
            Schema.isPattern(
              /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Shipment plan ID' }),
          segmentPlanId: Schema.String.check(
            Schema.isPattern(
              /^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Segment plan ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/shipments/v4/plans/:shipmentPlanId/:segmentPlanId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shipmentPlanId: Schema.String.check(
            Schema.isPattern(
              /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Shipment plan ID' }),
          segmentPlanId: Schema.String.check(
            Schema.isPattern(
              /^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Segment plan ID' }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({ description: 'Description of the segment' }),
            ),
            durationS: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                description: 'Segment duration in seconds.',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'Name of the segment' }),
            ),
            trackingId: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description: 'ID of the tracking device that produces data for this segment',
              }),
            ),
            transportMode: Schema.optionalKey(
              Schema.Literals(['car', 'truck', 'sea', 'air', 'undefined']).annotate({
                description: 'Transport mode of the segment',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['description', 'durationS', 'name', 'trackingId', 'transportMode'].includes(key),
              ),
            ),
          )
          .annotate({
            description: 'A segment of a shipment plan.',
            jsonSchemaExamples: [
              {
                description: 'From factory to port',
                durationS: 3600,
                name: 'Truck transport',
                trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                transportMode: 'truck',
              },
            ],
          }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/shipments/v4/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/shipments/v4/:shipmentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shipmentId: Schema.String.check(
            Schema.isPattern(
              /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Shipment ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shipments/v4/:shipmentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shipmentId: Schema.String.check(
            Schema.isPattern(
              /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Shipment ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/shipments/v4/:shipmentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shipmentId: Schema.String.check(
            Schema.isPattern(
              /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Shipment ID' }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            autoStart: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
              }),
            ),
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({ description: 'Description of the shipment' }),
            ),
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'Name of the shipment' }),
            ),
            providedEta: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'ETA for the shipment' }),
            ),
            providedEtd: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'ETD for the shipment' }),
            ),
            ruleIds: Schema.optionalKey(
              Schema.Array(
                Schema.String.check(Schema.isUUID()).annotate({
                  description: 'Must be a valid UUIDv4.\n',
                }),
              )
                .check(Schema.isMaxLength(10))
                .annotate({ description: 'Array of `ruleId`s to associate with the shipment' }),
            ),
            segments: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    description: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 1000, {
                          expected: 'a string of at most 1000 characters',
                        }),
                      ).annotate({ description: 'Description of the segment' }),
                    ),
                    destination: Schema.String.check(
                      Schema.isPattern(
                        /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      ),
                    ).annotate({ description: 'Destination location of this segment' }),
                    name: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 50, {
                          expected: 'a string of at most 50 characters',
                        }),
                      ).annotate({ description: 'Name of the segment' }),
                    ),
                    origin: Schema.String.check(
                      Schema.isPattern(
                        /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      ),
                    ).annotate({ description: 'Origin location of this segment' }),
                    providedEta: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'ETA for the segment' }),
                    ),
                    providedEtd: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'ETD for the segment' }),
                    ),
                    trackingId: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 50, {
                          expected: 'a string of at most 50 characters',
                        }),
                      ).annotate({
                        description:
                          'ID of the tracking device that produces data for this segment',
                      }),
                    ),
                    transportMode: Schema.Literals([
                      'car',
                      'truck',
                      'sea',
                      'air',
                      'undefined',
                    ]).annotate({ description: 'Transport mode of the segment' }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'description',
                          'destination',
                          'name',
                          'origin',
                          'providedEta',
                          'providedEtd',
                          'trackingId',
                          'transportMode',
                        ].includes(key),
                      ),
                    ),
                  )
                  .annotate({
                    description: 'A segment of a shipment.',
                    jsonSchemaExamples: [
                      {
                        description: 'From factory to port',
                        destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                        name: 'Truck transport',
                        origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                        trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                        transportMode: 'truck',
                      },
                    ],
                  }),
              )
                .check(Schema.isMinLength(1), Schema.isMaxLength(20))
                .annotate({
                  description:
                    'Array of objects each defining the origin and destination of the segment',
                }),
            ),
            status: Schema.optionalKey(
              Schema.Literals(['pending', 'ongoing', 'completed', 'cancelled']).annotate({
                description: 'Status of the shipment',
              }),
            ),
            subShipment: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Flag telling if shipment is a subShipment.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'autoStart',
                  'description',
                  'name',
                  'providedEta',
                  'providedEtd',
                  'ruleIds',
                  'segments',
                  'status',
                  'subShipment',
                ].includes(key),
              ),
            ),
          )
          .annotate({ description: 'Body for updating a shipment' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipments/v4/:shipmentId/:segmentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shipmentId: Schema.String.check(
            Schema.isPattern(
              /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Shipment ID' }),
          segmentId: Schema.String.check(
            Schema.isPattern(
              /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Segment ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/shipments/v4/:shipmentId/:segmentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shipmentId: Schema.String.check(
            Schema.isPattern(
              /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Shipment ID' }),
          segmentId: Schema.String.check(
            Schema.isPattern(
              /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Segment ID' }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({ description: 'Description of the segment' }),
            ),
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'Name of the segment' }),
            ),
            providedEta: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'ETA for the segment' }),
            ),
            providedEtd: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'ETD for the segment' }),
            ),
            status: Schema.optionalKey(
              Schema.Literals(['pending', 'ongoing', 'completed', 'cancelled']).annotate({
                description: 'Status of the segment',
              }),
            ),
            trackingId: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description: 'ID of the tracking device that produces data for the segment',
              }),
            ),
            transportMode: Schema.optionalKey(
              Schema.Literals(['car', 'truck', 'sea', 'air', 'undefined']).annotate({
                description: 'Transport mode of the segment',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'description',
                  'name',
                  'providedEta',
                  'providedEtd',
                  'status',
                  'trackingId',
                  'transportMode',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description: 'A segment of a shipment.',
            jsonSchemaExamples: [
              {
                description: 'From factory to port',
                name: 'Truck transport',
                trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                transportMode: 'truck',
              },
            ],
          }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipments/v4/:trackingId/segments',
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
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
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
          status: Schema.optionalKey(
            Schema.Literals(['pending', 'ongoing', 'completed', 'cancelled']),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
