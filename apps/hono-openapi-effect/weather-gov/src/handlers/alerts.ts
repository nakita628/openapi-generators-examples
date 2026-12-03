import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AlertCapSchema,
  AlertGeoJsonSchema,
  AlertJsonLdSchema,
  AlertIdSchema,
  AlertCertaintySchema,
  AlertSeveritySchema,
  AlertUrgencySchema,
  AreaCodeSchema,
  MarineRegionCodeSchema,
  NWSZoneIDSchema,
  PointStringSchema,
  ActiveAlertCollectionResponse,
  AlertCollectionResponse,
  ErrorResponse,
} from '../components'

export const alertsHandler = new Hono()
  .get(
    '/alerts',
    describeRoute({
      description: 'Returns all alerts',
      operationId: 'alerts_query',
      responses: {
        '200': AlertCollectionResponse,
        '301': { description: 'Certain common queries may be redirected to discrete URLs' },
        default: ErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.optionalKey(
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
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          status: Schema.optionalKey(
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
                Schema.Array(Schema.Literals(['actual', 'exercise', 'system', 'test', 'draft'])),
              ),
            ),
          ),
          message_type: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['alert', 'update', 'cancel']))),
            ),
          ),
          event: Schema.optionalKey(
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
                Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9 ]+$/))),
              ),
            ),
          ),
          code: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isPattern(/^\w{3}$/)))),
            ),
          ),
          area: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(AreaCodeSchema)),
            ),
          ),
          point: Schema.optionalKey(PointStringSchema),
          region: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(MarineRegionCodeSchema)),
            ),
          ),
          region_type: Schema.optionalKey(Schema.Literals(['land', 'marine'])),
          zone: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(NWSZoneIDSchema)),
            ),
          ),
          urgency: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(AlertUrgencySchema)),
            ),
          ),
          severity: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(AlertSeveritySchema)),
            ),
          ),
          certainty: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(AlertCertaintySchema)),
            ),
          ),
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
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(500))),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/active',
    describeRoute({
      description: 'Returns all currently active alerts',
      operationId: 'alerts_active',
      responses: {
        '200': ActiveAlertCollectionResponse,
        '301': { description: 'Certain common queries may be redirected to discrete URLs' },
        default: ErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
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
                Schema.Array(Schema.Literals(['actual', 'exercise', 'system', 'test', 'draft'])),
              ),
            ),
          ),
          message_type: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['alert', 'update', 'cancel']))),
            ),
          ),
          event: Schema.optionalKey(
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
                Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9 ]+$/))),
              ),
            ),
          ),
          code: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isPattern(/^\w{3}$/)))),
            ),
          ),
          area: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(AreaCodeSchema)),
            ),
          ),
          point: Schema.optionalKey(PointStringSchema),
          region: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(MarineRegionCodeSchema)),
            ),
          ),
          region_type: Schema.optionalKey(Schema.Literals(['land', 'marine'])),
          zone: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(NWSZoneIDSchema)),
            ),
          ),
          urgency: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(AlertUrgencySchema)),
            ),
          ),
          severity: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(AlertSeveritySchema)),
            ),
          ),
          certainty: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(AlertCertaintySchema)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/active/count',
    describeRoute({
      description: 'Returns info on the number of active alerts',
      operationId: 'alerts_active_count',
      responses: {
        '200': {
          description:
            'A data structure showing the counts of active alerts broken down by various categories',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: {
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    total: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0),
                      ).annotate({ description: 'The total number of active alerts' }),
                    ),
                    land: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0),
                      ).annotate({
                        description: 'The total number of active alerts affecting land zones',
                      }),
                    ),
                    marine: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0),
                      ).annotate({
                        description: 'The total number of active alerts affecting marine zones',
                      }),
                    ),
                    regions: Schema.optionalKey(
                      Schema.Record(
                        Schema.String,
                        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                      ).annotate({ description: 'Active alerts by marine region' }),
                    ),
                    areas: Schema.optionalKey(
                      Schema.Record(
                        Schema.String,
                        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                      ).annotate({ description: 'Active alerts by area (state/territory)' }),
                    ),
                    zones: Schema.optionalKey(
                      Schema.Record(
                        Schema.String,
                        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                      ).annotate({
                        description: 'Active alerts by NWS public zone or county code',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/active/zone/:zoneId',
    describeRoute({
      description: 'Returns active alerts for the given NWS public zone or county',
      operationId: 'alerts_active_zone',
      responses: { '200': ActiveAlertCollectionResponse, default: ErrorResponse },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ zoneId: NWSZoneIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/active/area/:area',
    describeRoute({
      description: 'Returns active alerts for the given area (state or marine area)',
      operationId: 'alerts_active_area',
      responses: { '200': ActiveAlertCollectionResponse, default: ErrorResponse },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ area: AreaCodeSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/active/region/:region',
    describeRoute({
      description: 'Returns active alerts for the given marine region',
      operationId: 'alerts_active_region',
      responses: { '200': ActiveAlertCollectionResponse, default: ErrorResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ region: MarineRegionCodeSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/types',
    describeRoute({
      description: 'Returns a list of alert types',
      operationId: 'alerts_types',
      responses: {
        '200': {
          description: 'A list of recognized event types',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: {
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    eventTypes: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'A list of recognized event types',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:id',
    describeRoute({
      description: 'Returns a specific alert',
      operationId: 'alerts_single',
      responses: {
        '200': {
          description: 'An alert record',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: {
            'application/geo+json': {
              schema: resolver(Schema.toStandardSchemaV1(AlertGeoJsonSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(AlertJsonLdSchema)),
            },
            'application/cap+xml': { schema: resolver(Schema.toStandardSchemaV1(AlertCapSchema)) },
          },
          'x-url-content-negotiation-extensions': {
            json: 'application/geo+json',
            cap: 'application/cap+xml',
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: AlertIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
