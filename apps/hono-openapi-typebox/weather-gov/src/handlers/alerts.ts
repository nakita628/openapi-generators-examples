import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(
        Type.Object({
          active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          start: Type.Optional(Type.String({ format: 'date-time' })),
          end: Type.Optional(Type.String({ format: 'date-time' })),
          status: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('actual'),
                Type.Literal('exercise'),
                Type.Literal('system'),
                Type.Literal('test'),
                Type.Literal('draft'),
              ]),
            ),
          ),
          message_type: Type.Optional(
            Type.Array(
              Type.Union([Type.Literal('alert'), Type.Literal('update'), Type.Literal('cancel')]),
            ),
          ),
          event: Type.Optional(Type.Array(Type.String({ pattern: '^[A-Za-z0-9 ]+$' }))),
          code: Type.Optional(Type.Array(Type.String({ pattern: '^\\w{3}$' }))),
          area: Type.Optional(Type.Array(AreaCodeSchema)),
          point: Type.Optional(PointStringSchema),
          region: Type.Optional(Type.Array(MarineRegionCodeSchema)),
          region_type: Type.Optional(Type.Union([Type.Literal('land'), Type.Literal('marine')])),
          zone: Type.Optional(Type.Array(NWSZoneIDSchema)),
          urgency: Type.Optional(Type.Array(AlertUrgencySchema)),
          severity: Type.Optional(Type.Array(AlertSeveritySchema)),
          certainty: Type.Optional(Type.Array(AlertCertaintySchema)),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '500' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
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
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('actual'),
                Type.Literal('exercise'),
                Type.Literal('system'),
                Type.Literal('test'),
                Type.Literal('draft'),
              ]),
            ),
          ),
          message_type: Type.Optional(
            Type.Array(
              Type.Union([Type.Literal('alert'), Type.Literal('update'), Type.Literal('cancel')]),
            ),
          ),
          event: Type.Optional(Type.Array(Type.String({ pattern: '^[A-Za-z0-9 ]+$' }))),
          code: Type.Optional(Type.Array(Type.String({ pattern: '^\\w{3}$' }))),
          area: Type.Optional(Type.Array(AreaCodeSchema)),
          point: Type.Optional(PointStringSchema),
          region: Type.Optional(Type.Array(MarineRegionCodeSchema)),
          region_type: Type.Optional(Type.Union([Type.Literal('land'), Type.Literal('marine')])),
          zone: Type.Optional(Type.Array(NWSZoneIDSchema)),
          urgency: Type.Optional(Type.Array(AlertUrgencySchema)),
          severity: Type.Optional(Type.Array(AlertSeveritySchema)),
          certainty: Type.Optional(Type.Array(AlertCertaintySchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(
                      Type.Integer({
                        minimum: 0,
                        description: 'The total number of active alerts',
                      }),
                    ),
                    land: Type.Optional(
                      Type.Integer({
                        minimum: 0,
                        description: 'The total number of active alerts affecting land zones',
                      }),
                    ),
                    marine: Type.Optional(
                      Type.Integer({
                        minimum: 0,
                        description: 'The total number of active alerts affecting marine zones',
                      }),
                    ),
                    regions: Type.Optional(
                      Type.Record(Type.String(), Type.Integer({ minimum: 1 }), {
                        description: 'Active alerts by marine region',
                      }),
                    ),
                    areas: Type.Optional(
                      Type.Record(Type.String(), Type.Integer({ minimum: 1 }), {
                        description: 'Active alerts by area (state/territory)',
                      }),
                    ),
                    zones: Type.Optional(
                      Type.Record(Type.String(), Type.Integer({ minimum: 1 }), {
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
    validator('param', toStandardSchemaV1(Type.Object({ zoneId: NWSZoneIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/active/area/:area',
    describeRoute({
      description: 'Returns active alerts for the given area (state or marine area)',
      operationId: 'alerts_active_area',
      responses: { '200': ActiveAlertCollectionResponse, default: ErrorResponse },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ area: AreaCodeSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/active/region/:region',
    describeRoute({
      description: 'Returns active alerts for the given marine region',
      operationId: 'alerts_active_region',
      responses: { '200': ActiveAlertCollectionResponse, default: ErrorResponse },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ region: MarineRegionCodeSchema }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    eventTypes: Type.Optional(
                      Type.Array(Type.String(), {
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
            'application/geo+json': { schema: resolver(toStandardSchemaV1(AlertGeoJsonSchema)) },
            'application/ld+json': { schema: resolver(toStandardSchemaV1(AlertJsonLdSchema)) },
            'application/cap+xml': { schema: resolver(toStandardSchemaV1(AlertCapSchema)) },
          },
          'x-url-content-negotiation-extensions': {
            json: 'application/geo+json',
            cap: 'application/cap+xml',
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: AlertIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
