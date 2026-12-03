import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AlertIdSchema = Schema.String.annotate({
  description: 'The identifier of the alert message.',
})

export type AlertId = Schema.Schema.Type<typeof AlertIdSchema>

export const NWSZoneIDSchema = Schema.String.check(
  Schema.isPattern(
    /^(A[KLMNRSZ]|C[AOT]|D[CE]|F[LM]|G[AMU]|I[ADLN]|K[SY]|L[ACEHMOS]|M[ADEHINOPST]|N[CDEHJMVY]|O[HKR]|P[AHKMRSWZ]|S[CDL]|T[NX]|UT|V[AIT]|W[AIVY]|[HR]I)[CZ]\d{3}$/,
  ),
).annotate({
  description:
    'UGC identifier for a NWS forecast zone or county.\nThe first two letters will correspond to either a state code or marine area code (see #/components/schemas/StateTerritoryCode and #/components/schemas/MarineAreaCode for lists of valid letter combinations).\nThe third letter will be Z for public/fire zone or C for county.\n',
})

export type NWSZoneID = Schema.Schema.Type<typeof NWSZoneIDSchema>

export const AlertStatusSchema = Schema.Literals(['Actual', 'Exercise', 'System', 'Test', 'Draft'])

export type AlertStatus = Schema.Schema.Type<typeof AlertStatusSchema>

export const AlertMessageTypeSchema = Schema.Literals(['Alert', 'Update', 'Cancel', 'Ack', 'Error'])

export type AlertMessageType = Schema.Schema.Type<typeof AlertMessageTypeSchema>

export const AlertSeveritySchema = Schema.Literals([
  'Extreme',
  'Severe',
  'Moderate',
  'Minor',
  'Unknown',
])

export type AlertSeverity = Schema.Schema.Type<typeof AlertSeveritySchema>

export const AlertCertaintySchema = Schema.Literals([
  'Observed',
  'Likely',
  'Possible',
  'Unlikely',
  'Unknown',
])

export type AlertCertainty = Schema.Schema.Type<typeof AlertCertaintySchema>

export const AlertUrgencySchema = Schema.Literals([
  'Immediate',
  'Expected',
  'Future',
  'Past',
  'Unknown',
])

export type AlertUrgency = Schema.Schema.Type<typeof AlertUrgencySchema>

export const AlertSchema = Schema.Struct({
  id: Schema.optionalKey(AlertIdSchema),
  areaDesc: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A textual description of the area affected by the alert.',
    }),
  ),
  geocode: Schema.optionalKey(
    Schema.Struct({
      UGC: Schema.optionalKey(
        Schema.Array(NWSZoneIDSchema).annotate({
          description: 'A list of NWS public zone or county identifiers.',
        }),
      ),
      SAME: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isPattern(/^\d{6}$/))).annotate({
          description:
            'A list of SAME (Specific Area Message Encoding) codes for affected counties.',
        }),
      ),
    }).annotate({
      description: 'Lists of codes for NWS public zones and counties affected by the alert.',
    }),
  ),
  affectedZones: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'An array of API links for zones affected by the alert. This is an API-specific extension field and is not part of the CAP specification.\n',
    }),
  ),
  references: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        '@id': Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'An API link to the prior alert.',
          }),
        ),
        identifier: Schema.optionalKey(AlertIdSchema),
        sender: Schema.optionalKey(
          Schema.String.annotate({ description: 'The sender of the prior alert.' }),
        ),
        sent: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The time the prior alert was sent.' }),
        ),
      }),
    ).annotate({ description: 'A list of prior alerts that this alert updates or replaces.' }),
  ),
  sent: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time of the origination of the alert message.' }),
  ),
  effective: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The effective time of the information of the alert message.' }),
  ),
  onset: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The expected time of the beginning of the subject event of the alert message.',
    }),
  ),
  expires: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The expiry time of the information of the alert message.' }),
  ),
  ends: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The expected end time of the subject event of the alert message.' }),
  ),
  status: Schema.optionalKey(AlertStatusSchema),
  messageType: Schema.optionalKey(AlertMessageTypeSchema),
  category: Schema.optionalKey(
    Schema.Literals([
      'Met',
      'Geo',
      'Safety',
      'Security',
      'Rescue',
      'Fire',
      'Health',
      'Env',
      'Transport',
      'Infra',
      'CBRNE',
      'Other',
    ]).annotate({
      description: 'The code denoting the category of the subject event of the alert message.',
    }),
  ),
  severity: Schema.optionalKey(AlertSeveritySchema),
  certainty: Schema.optionalKey(AlertCertaintySchema),
  urgency: Schema.optionalKey(AlertUrgencySchema),
  event: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The text denoting the type of the subject event of the alert message.',
    }),
  ),
  sender: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email address of the NWS webmaster.' }),
  ),
  senderName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The text naming the originator of the alert message.' }),
  ),
  headline: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The text headline of the alert message.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The text describing the subject event of the alert message.',
    }),
  ),
  instruction: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The text describing the recommended action to be taken by recipients of the alert message.\n',
    }),
  ),
  note: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The text note accompanying the alert message. Per CAP spec, this should accompany alerts with a status of "Test".\n',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Literals([
      'Shelter',
      'Evacuate',
      'Prepare',
      'Execute',
      'Avoid',
      'Monitor',
      'Assess',
      'AllClear',
      'None',
    ]).annotate({
      description:
        'The code denoting the type of action recommended for the target audience.\nThis corresponds to responseType in the CAP specification.\n',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.Unknown)).annotate({
      description:
        'System-specific additional parameters associated with the alert message.\nThe keys in this object correspond to parameter definitions in the NWS CAP specification.\n',
    }),
  ),
  scope: Schema.optionalKey(
    Schema.Literals(['Public', 'Restricted', 'Private']).annotate({
      description: 'The code denoting the intended distribution of the alert message.',
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The code denoting the special handling of the alert message.',
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The code denoting the language of the info sub-element of the alert message.',
    }),
  ),
  web: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier of the hyperlink associating additional information within the alert message.',
    }),
  ),
  eventCode: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.Unknown)).annotate({
      description:
        'System-specific code identifiying the event type of the alert message The keys in this object correspond to eventCode definitions in the NWS CAP specification.\n',
    }),
  ),
}).annotate({
  description:
    'An object representing a public alert message.\nUnless otherwise noted, the fields in this object correspond to the National Weather Service CAP v1.2 specification, which extends the OASIS Common Alerting Protocol (CAP) v1.2 specification and USA Integrated Public Alert and Warning System (IPAWS) Profile v1.0. Refer to this documentation for more complete information.\nhttp://docs.oasis-open.org/emergency/cap/v1.2/CAP-v1.2-os.html http://docs.oasis-open.org/emergency/cap/v1.2/ipaws-profile/v1.0/cs01/cap-v1.2-ipaws-profile-cs01.html https://vlab.noaa.gov/web/nws-common-alerting-protocol/cap-documentation\n',
})

export type Alert = Schema.Schema.Type<typeof AlertSchema>

export const ActiveAlertCollectionSchema = Schema.Struct({
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'A title describing the alert collection' }),
  ),
  updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The last time a change occurred to this collection' }),
  ),
})

export type ActiveAlertCollection = Schema.Schema.Type<typeof ActiveAlertCollectionSchema>

export const PaginationInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    next: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'A link to the next page of records',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['next'].includes(key))))
  .annotate({ description: 'Links for retrieving more data from paged data sets' })

export type PaginationInfo = Schema.Schema.Type<typeof PaginationInfoSchema>

export const AlertCollectionSchema = Schema.Struct({
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'A title describing the alert collection' }),
  ),
  updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The last time a change occurred to this collection' }),
  ),
  pagination: Schema.optionalKey(PaginationInfoSchema),
})

export type AlertCollection = Schema.Schema.Type<typeof AlertCollectionSchema>

export const JsonLdContextSchema = Schema.Union([Schema.Array(Schema.Unknown), Schema.Struct({})])

export type JsonLdContext = Schema.Schema.Type<typeof JsonLdContextSchema>

export const GeoJsonCoordinateSchema = Schema.Array(Schema.Number)
  .check(Schema.isMinLength(2))
  .annotate({
    description:
      'A GeoJSON coordinate. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
  })

export type GeoJsonCoordinate = Schema.Schema.Type<typeof GeoJsonCoordinateSchema>

export const GeoJsonBoundingBoxSchema = Schema.Array(Schema.Number)
  .check(Schema.isMinLength(4))
  .annotate({
    description:
      'A GeoJSON bounding box. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
  })

export type GeoJsonBoundingBox = Schema.Schema.Type<typeof GeoJsonBoundingBoxSchema>

export const GeoJsonLineStringSchema = Schema.Array(GeoJsonCoordinateSchema)
  .check(Schema.isMinLength(2))
  .annotate({
    description:
      'A GeoJSON line string. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
  })

export type GeoJsonLineString = Schema.Schema.Type<typeof GeoJsonLineStringSchema>

export const GeoJsonPolygonSchema = Schema.Array(
  Schema.Array(GeoJsonCoordinateSchema).check(Schema.isMinLength(4)),
).annotate({
  description:
    'A GeoJSON polygon. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
})

export type GeoJsonPolygon = Schema.Schema.Type<typeof GeoJsonPolygonSchema>

export const GeoJsonGeometrySchema = Schema.Union([
  Schema.Struct({
    type: Schema.Literal('Point'),
    coordinates: GeoJsonCoordinateSchema,
    bbox: Schema.optionalKey(GeoJsonBoundingBoxSchema),
  }),
  Schema.Struct({
    type: Schema.Literal('LineString'),
    coordinates: GeoJsonLineStringSchema,
    bbox: Schema.optionalKey(GeoJsonBoundingBoxSchema),
  }),
  Schema.Struct({
    type: Schema.Literal('Polygon'),
    coordinates: GeoJsonPolygonSchema,
    bbox: Schema.optionalKey(GeoJsonBoundingBoxSchema),
  }),
  Schema.Struct({
    type: Schema.Literal('MultiPoint'),
    coordinates: Schema.Array(GeoJsonCoordinateSchema),
    bbox: Schema.optionalKey(GeoJsonBoundingBoxSchema),
  }),
  Schema.Struct({
    type: Schema.Literal('MultiLineString'),
    coordinates: Schema.Array(GeoJsonLineStringSchema),
    bbox: Schema.optionalKey(GeoJsonBoundingBoxSchema),
  }),
  Schema.Struct({
    type: Schema.Literal('MultiPolygon'),
    coordinates: Schema.Array(GeoJsonPolygonSchema),
    bbox: Schema.optionalKey(GeoJsonBoundingBoxSchema),
  }),
  Schema.Null,
]).annotate({
  description:
    'A GeoJSON geometry object. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
})

export type GeoJsonGeometry = Schema.Schema.Type<typeof GeoJsonGeometrySchema>

export const GeoJsonFeatureSchema = Schema.StructWithRest(
  Schema.Struct({
    '@context': Schema.optionalKey(JsonLdContextSchema),
    id: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
    type: Schema.Literal('Feature'),
    geometry: GeoJsonGeometrySchema,
    properties: Schema.Struct({}),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['@context', 'id', 'type', 'geometry', 'properties'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'A GeoJSON feature. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
  })

export type GeoJsonFeature = Schema.Schema.Type<typeof GeoJsonFeatureSchema>

export const GeoJsonFeatureCollectionSchema = Schema.Struct({
  '@context': Schema.optionalKey(JsonLdContextSchema),
  type: Schema.Literal('FeatureCollection'),
  features: Schema.Array(GeoJsonFeatureSchema),
}).annotate({
  description:
    'A GeoJSON feature collection. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
})

export type GeoJsonFeatureCollection = Schema.Schema.Type<typeof GeoJsonFeatureCollectionSchema>

export const ActiveAlertCollectionGeoJsonSchema = (() => {
  const M0 = GeoJsonFeatureCollectionSchema
  const M1 = Schema.Struct({
    features: Schema.optionalKey(
      Schema.Array(Schema.Struct({ properties: Schema.optionalKey(AlertSchema) })),
    ),
  })
  const M2 = ActiveAlertCollectionSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ActiveAlertCollectionGeoJson = Schema.Schema.Type<
  typeof ActiveAlertCollectionGeoJsonSchema
>

export const AlertCollectionGeoJsonSchema = (() => {
  const M0 = GeoJsonFeatureCollectionSchema
  const M1 = Schema.Struct({
    features: Schema.optionalKey(
      Schema.Array(Schema.Struct({ properties: Schema.optionalKey(AlertSchema) })),
    ),
  })
  const M2 = AlertCollectionSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type AlertCollectionGeoJson = Schema.Schema.Type<typeof AlertCollectionGeoJsonSchema>

export const ActiveAlertCollectionJsonLdSchema = (() => {
  const M0 = ActiveAlertCollectionSchema
  const M1 = Schema.Struct({
    '@context': Schema.optionalKey(JsonLdContextSchema),
    '@graph': Schema.optionalKey(Schema.Array(AlertSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ActiveAlertCollectionJsonLd = Schema.Schema.Type<
  typeof ActiveAlertCollectionJsonLdSchema
>

export const AlertCollectionJsonLdSchema = (() => {
  const M0 = AlertCollectionSchema
  const M1 = Schema.Struct({
    '@context': Schema.optionalKey(JsonLdContextSchema),
    '@graph': Schema.optionalKey(Schema.Array(AlertSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type AlertCollectionJsonLd = Schema.Schema.Type<typeof AlertCollectionJsonLdSchema>

export const AlertCapSchema = Schema.Struct({})

export type AlertCap = Schema.Schema.Type<typeof AlertCapSchema>

export const AlertGeoJsonSchema = (() => {
  const M0 = GeoJsonFeatureSchema
  const M1 = Schema.Struct({ properties: Schema.optionalKey(AlertSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type AlertGeoJson = Schema.Schema.Type<typeof AlertGeoJsonSchema>

export const AlertJsonLdSchema = Schema.Struct({
  '@graph': Schema.optionalKey(Schema.Array(AlertSchema)),
})

export type AlertJsonLd = Schema.Schema.Type<typeof AlertJsonLdSchema>

export const AlertXMLParameterSchema = Schema.Struct({
  valueName: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type AlertXMLParameter = Schema.Schema.Type<typeof AlertXMLParameterSchema>

export const AlertAtomEntrySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  updated: Schema.optionalKey(Schema.String),
  published: Schema.optionalKey(Schema.String),
  author: Schema.optionalKey(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
  summary: Schema.optionalKey(Schema.String),
  event: Schema.optionalKey(Schema.String),
  sent: Schema.optionalKey(Schema.String),
  effective: Schema.optionalKey(Schema.String),
  expires: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
  msgType: Schema.optionalKey(Schema.String),
  category: Schema.optionalKey(Schema.String),
  urgency: Schema.optionalKey(Schema.String),
  severity: Schema.optionalKey(Schema.String),
  certainty: Schema.optionalKey(Schema.String),
  areaDesc: Schema.optionalKey(Schema.String),
  polygon: Schema.optionalKey(Schema.String),
  geocode: Schema.optionalKey(Schema.Array(AlertXMLParameterSchema)),
  parameter: Schema.optionalKey(Schema.Array(AlertXMLParameterSchema)),
}).annotate({ description: 'An alert entry in an Atom feed' })

export type AlertAtomEntry = Schema.Schema.Type<typeof AlertAtomEntrySchema>

export const AlertAtomFeedSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  generator: Schema.optionalKey(Schema.String),
  updated: Schema.optionalKey(Schema.String),
  author: Schema.optionalKey(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
  title: Schema.optionalKey(Schema.String),
  entry: Schema.optionalKey(Schema.Array(AlertAtomEntrySchema)),
}).annotate({ description: 'An alert feed in Atom format' })

export type AlertAtomFeed = Schema.Schema.Type<typeof AlertAtomFeedSchema>

export const StateTerritoryCodeSchema = Schema.Literals([
  'AL',
  'AK',
  'AS',
  'AR',
  'AZ',
  'CA',
  'CO',
  'CT',
  'DE',
  'DC',
  'FL',
  'GA',
  'GU',
  'HI',
  'ID',
  'IL',
  'IN',
  'IA',
  'KS',
  'KY',
  'LA',
  'ME',
  'MD',
  'MA',
  'MI',
  'MN',
  'MS',
  'MO',
  'MT',
  'NE',
  'NV',
  'NH',
  'NJ',
  'NM',
  'NY',
  'NC',
  'ND',
  'OH',
  'OK',
  'OR',
  'PA',
  'PR',
  'RI',
  'SC',
  'SD',
  'TN',
  'TX',
  'UT',
  'VT',
  'VI',
  'VA',
  'WA',
  'WV',
  'WI',
  'WY',
  'MP',
  'PW',
  'FM',
  'MH',
])

export type StateTerritoryCode = Schema.Schema.Type<typeof StateTerritoryCodeSchema>

export const MarineAreaCodeSchema = Schema.Literals([
  'AM',
  'AN',
  'GM',
  'LC',
  'LE',
  'LH',
  'LM',
  'LO',
  'LS',
  'PH',
  'PK',
  'PM',
  'PS',
  'PZ',
  'SL',
]).annotate({
  description:
    'Marine area code as defined in NWS Directive 10-302:\n* AM: Western North Atlantic Ocean and along U.S. East Coast south of Currituck Beach Light NC following the coastline into Gulf of Mexico to Ocean Reef FL including the Caribbean\n* AN: Western North Atlantic Ocean and along U.S. East Coast from Canadian border south to Currituck Beach Light NC\n* GM: Gulf of Mexico and along the U.S. Gulf Coast from the Mexican border to Ocean Reef FL\n* LC: Lake St. Clair\n* LE: Lake Erie\n* LH: Lake Huron\n* LM: Lake Michigan\n* LO: Lake Ontario\n* LS: Lake Superior\n* PH: Central Pacific Ocean including Hawaiian waters\n* PK: North Pacific Ocean near Alaska and along Alaska coastline including the Bering Sea and the Gulf of Alaska\n* PM: Western Pacific Ocean including Mariana Island waters\n* PS: South Central Pacific Ocean including American Samoa waters\n* PZ: Eastern North Pacific Ocean and along U.S. West Coast from Canadian border to Mexican border\n* SL: St. Lawrence River above St. Regis\n',
})

export type MarineAreaCode = Schema.Schema.Type<typeof MarineAreaCodeSchema>

export const AreaCodeSchema = Schema.Union([
  StateTerritoryCodeSchema,
  MarineAreaCodeSchema,
]).annotate({ description: 'State/territory codes and marine area codes' })

export type AreaCode = Schema.Schema.Type<typeof AreaCodeSchema>

export const AstronomicalDataSchema = Schema.Struct({
  sunrise: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        "The timestamp of sunrise, defined as when the sun angle is 90°35' from vertical.\n",
    }),
  ),
  sunset: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        "The timestamp of sunset, defined as when the sun angle is 90°35' from vertical.\n",
    }),
  ),
  transit: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The timestamp when the sun reaches its zenith.\n' }),
  ),
  civilTwilightBegin: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The timestamp of the onset of civil twilight, defined as when the sun angle is 96° from vertical. This is the beginning of civil dawn and lasts until sunrise.\n',
    }),
  ),
  civilTwilightEnd: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The timestamp of the end of civil twilight, defined as when the sun angle is 96° from vertical. This is the end of civil dusk, which begins at sunset.\n',
    }),
  ),
  nauticalTwilightBegin: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The timestamp of the onset of nautical twilight, defined as when the sun angle is 102° from vertical. This is the beginning of nautical dawn and lasts until the civil dawn.\n',
    }),
  ),
  nauticalTwilightEnd: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The timestamp of the end of nautical twilight, defined as when the sun angle is 102° from vertical. This is the end of nautical dusk, which begins at the end of civil twilight.\n',
    }),
  ),
  astronomicalTwilightBegin: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The timestamp of the onset of astronomical twilight, defined as when the sun angle is 108° from vertical. This is the beginning of astronomical dawn and lasts until the nautical dawn.\n',
    }),
  ),
  astronomicalTwilightEnd: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The timestamp of the end of astronomical twilight, defined as when the sun angle is 108° from vertical. This is the end of astronomical dusk, which begins at the end of nautical twilight.\n',
    }),
  ),
}).annotate({
  description: 'An object representing sunrise, sunset, and twilight information for a location.\n',
})

export type AstronomicalData = Schema.Schema.Type<typeof AstronomicalDataSchema>

export const ATSUIdentifierSchema = Schema.String.check(Schema.isPattern(/^[A-Z]{3,4}$/)).annotate({
  description: 'ATSU Identifier',
})

export type ATSUIdentifier = Schema.Schema.Type<typeof ATSUIdentifierSchema>

export const BinaryFileSchema = Schema.instanceOf(File)

export type BinaryFile = Schema.Schema.Type<typeof BinaryFileSchema>

export const NWSCenterWeatherServiceUnitIdSchema = Schema.Literals([
  'ZAB',
  'ZAN',
  'ZAU',
  'ZBW',
  'ZDC',
  'ZDV',
  'ZFA',
  'ZFW',
  'ZHU',
  'ZID',
  'ZJX',
  'ZKC',
  'ZLA',
  'ZLC',
  'ZMA',
  'ZME',
  'ZMP',
  'ZNY',
  'ZOA',
  'ZOB',
  'ZSE',
  'ZTL',
]).annotate({ description: 'Three-letter identifier for a Center Weather Service Unit (CWSU).' })

export type NWSCenterWeatherServiceUnitId = Schema.Schema.Type<
  typeof NWSCenterWeatherServiceUnitIdSchema
>

export const CenterWeatherAdvisorySchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.String),
    issueTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    cwsu: Schema.optionalKey(NWSCenterWeatherServiceUnitIdSchema),
    sequence: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(101)),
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
    observedProperty: Schema.optionalKey(Schema.String),
    text: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'issueTime', 'cwsu', 'sequence', 'start', 'end', 'observedProperty', 'text'].includes(
        key,
      ),
    ),
  ),
)

export type CenterWeatherAdvisory = Schema.Schema.Type<typeof CenterWeatherAdvisorySchema>

export const CenterWeatherAdvisoryCollectionGeoJsonSchema = (() => {
  const M0 = GeoJsonFeatureCollectionSchema
  const M1 = Schema.Struct({
    features: Schema.optionalKey(
      Schema.Array(Schema.Struct({ properties: Schema.optionalKey(CenterWeatherAdvisorySchema) })),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CenterWeatherAdvisoryCollectionGeoJson = Schema.Schema.Type<
  typeof CenterWeatherAdvisoryCollectionGeoJsonSchema
>

export const CenterWeatherAdvisoryGeoJsonSchema = (() => {
  const M0 = GeoJsonFeatureSchema
  const M1 = Schema.Struct({ properties: Schema.optionalKey(CenterWeatherAdvisorySchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CenterWeatherAdvisoryGeoJson = Schema.Schema.Type<
  typeof CenterWeatherAdvisoryGeoJsonSchema
>

export const OfficeSchema = Schema.StructWithRest(
  Schema.Struct({
    '@context': Schema.optionalKey(JsonLdContextSchema),
    '@type': Schema.optionalKey(Schema.Literal('GovernmentOrganization')),
    '@id': Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    id: Schema.optionalKey(Schema.String),
    name: Schema.optionalKey(Schema.String),
    address: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          '@type': Schema.optionalKey(Schema.Literal('PostalAddress')),
          streetAddress: Schema.optionalKey(Schema.String),
          addressLocality: Schema.optionalKey(Schema.String),
          addressRegion: Schema.optionalKey(Schema.String),
          postalCode: Schema.optionalKey(Schema.String),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['@type', 'streetAddress', 'addressLocality', 'addressRegion', 'postalCode'].includes(
              key,
            ),
          ),
        ),
      ),
    ),
    telephone: Schema.optionalKey(Schema.String),
    faxNumber: Schema.optionalKey(Schema.String),
    email: Schema.optionalKey(Schema.String),
    sameAs: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    nwsRegion: Schema.optionalKey(Schema.String),
    parentOrganization: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    responsibleCounties: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
    ),
    responsibleForecastZones: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
    ),
    responsibleFireZones: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
    ),
    approvedObservationStations: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        '@context',
        '@type',
        '@id',
        'id',
        'name',
        'address',
        'telephone',
        'faxNumber',
        'email',
        'sameAs',
        'nwsRegion',
        'parentOrganization',
        'responsibleCounties',
        'responsibleForecastZones',
        'responsibleFireZones',
        'approvedObservationStations',
      ].includes(key),
    ),
  ),
)

export type Office = Schema.Schema.Type<typeof OfficeSchema>

export const CenterWeatherServiceUnitJsonLdSchema = OfficeSchema

export type CenterWeatherServiceUnitJsonLd = Schema.Schema.Type<
  typeof CenterWeatherServiceUnitJsonLdSchema
>

export const DateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ description: 'Date (in YYYY-MM-DD format).' })

export type Date = Schema.Schema.Type<typeof DateSchema>

export const GeometryStringSchema = Schema.NullOr(Schema.String).annotate({
  description: 'A geometry represented in Well-Known Text (WKT) format.',
})

export type GeometryString = Schema.Schema.Type<typeof GeometryStringSchema>

export const ISO8601IntervalSchema = Schema.Union([
  Schema.String.check(
    Schema.isPattern(
      /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
    ),
  ).annotate({ jsonSchemaExamples: ['2007-03-01T13:00:00Z/2008-05-11T15:30:00Z'] }),
  Schema.String.check(
    Schema.isPattern(
      /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?$/,
    ),
  ).annotate({ jsonSchemaExamples: ['2007-03-01T13:00:00Z/P1Y2M10DT2H30M'] }),
  Schema.String.check(
    Schema.isPattern(
      /^P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
    ),
  ).annotate({ jsonSchemaExamples: ['P1Y2M10DT2H30M/2008-05-11T15:30:00Z'] }),
]).annotate({
  description:
    'A time interval in ISO 8601 format. This can be one of:\n\n    1. Start and end time\n    2. Start time and duration\n    3. Duration and end time\nThe string "NOW" can also be used in place of a start/end time.\n',
})

export type ISO8601Interval = Schema.Schema.Type<typeof ISO8601IntervalSchema>

export const UnitOfMeasureSchema = Schema.String.check(
  Schema.isPattern(/^((wmo|uc|wmoUnit|nwsUnit):)?.*$/),
).annotate({
  description:
    'A string denoting a unit of measure, expressed in the format "{unit}" or "{namespace}:{unit}".\nUnits with the namespace "wmo" or "wmoUnit" are defined in the World Meteorological Organization Codes Registry at http://codes.wmo.int/common/unit and should be canonically resolvable to http://codes.wmo.int/common/unit/{unit}.\nUnits with the namespace "nwsUnit" are currently custom and do not align to any standard.\nUnits with no namespace or the namespace "uc" are compliant with the Unified Code for Units of Measure syntax defined at https://unitsofmeasure.org/. This also aligns with recent versions of the Geographic Markup Language (GML) standard, the IWXXM standard, and OGC Observations and Measurements v2.0 (ISO/DIS 19156).\nNamespaced units are considered deprecated. We will be aligning API to use the same standards as GML/IWXXM in the future.\n',
})

export type UnitOfMeasure = Schema.Schema.Type<typeof UnitOfMeasureSchema>

export const QuantitativeValueSchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({ description: 'A measured value' }),
    ),
    maxValue: Schema.optionalKey(
      Schema.Number.annotate({ description: 'The maximum value of a range of measured values' }),
    ),
    minValue: Schema.optionalKey(
      Schema.Number.annotate({ description: 'The minimum value of a range of measured values' }),
    ),
    unitCode: Schema.optionalKey(UnitOfMeasureSchema),
    qualityControl: Schema.optionalKey(
      Schema.Literals(['Z', 'C', 'S', 'V', 'X', 'Q', 'G', 'B', 'T']).annotate({
        description:
          'For values in observation records, the quality control flag from the MADIS system. The definitions of these flags can be found at https://madis.ncep.noaa.gov/madis_sfc_qc_notes.shtml\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['value', 'maxValue', 'minValue', 'unitCode', 'qualityControl'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue\n',
  })

export type QuantitativeValue = Schema.Schema.Type<typeof QuantitativeValueSchema>

export const GridpointQuantitativeValueLayerSchema = Schema.Struct({
  uom: Schema.optionalKey(UnitOfMeasureSchema),
  values: Schema.Array(
    Schema.StructWithRest(
      Schema.Struct({ validTime: ISO8601IntervalSchema, value: Schema.NullOr(Schema.Number) }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['validTime', 'value'].includes(key)),
      ),
    ),
  ),
}).annotate({
  description:
    'A gridpoint layer consisting of quantitative values (numeric values with associated units of measure).\n',
})

export type GridpointQuantitativeValueLayer = Schema.Schema.Type<
  typeof GridpointQuantitativeValueLayerSchema
>

export const GridpointSchema = Schema.StructWithRest(
  Schema.Struct({
    '@context': Schema.optionalKey(JsonLdContextSchema),
    geometry: Schema.optionalKey(GeometryStringSchema),
    '@id': Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    '@type': Schema.optionalKey(Schema.Literal('wx:Gridpoint')),
    updateTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    validTimes: Schema.optionalKey(ISO8601IntervalSchema),
    elevation: Schema.optionalKey(QuantitativeValueSchema),
    forecastOffice: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    gridId: Schema.optionalKey(Schema.String),
    gridX: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    ),
    gridY: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    ),
    weather: Schema.optionalKey(
      Schema.Struct({
        values: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              validTime: ISO8601IntervalSchema,
              value: Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    coverage: Schema.NullOr(
                      Schema.Literals([
                        'areas',
                        'brief',
                        'chance',
                        'definite',
                        'few',
                        'frequent',
                        'intermittent',
                        'isolated',
                        'likely',
                        'numerous',
                        'occasional',
                        'patchy',
                        'periods',
                        'scattered',
                        'slight_chance',
                        'widespread',
                      ]),
                    ),
                    weather: Schema.NullOr(
                      Schema.Literals([
                        'blowing_dust',
                        'blowing_sand',
                        'blowing_snow',
                        'drizzle',
                        'fog',
                        'freezing_fog',
                        'freezing_drizzle',
                        'freezing_rain',
                        'freezing_spray',
                        'frost',
                        'hail',
                        'haze',
                        'ice_crystals',
                        'ice_fog',
                        'rain',
                        'rain_showers',
                        'sleet',
                        'smoke',
                        'snow',
                        'snow_showers',
                        'thunderstorms',
                        'volcanic_ash',
                        'water_spouts',
                      ]),
                    ),
                    intensity: Schema.NullOr(
                      Schema.Literals(['very_light', 'light', 'moderate', 'heavy']),
                    ),
                    visibility: QuantitativeValueSchema,
                    attributes: Schema.Array(
                      Schema.Literals([
                        'damaging_wind',
                        'dry_thunderstorms',
                        'flooding',
                        'gusty_wind',
                        'heavy_rain',
                        'large_hail',
                        'small_hail',
                        'tornadoes',
                      ]),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['coverage', 'weather', 'intensity', 'visibility', 'attributes'].includes(
                          key,
                        ),
                      ),
                    ),
                  )
                  .annotate({
                    description: 'A value object representing expected weather phenomena.',
                  }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['validTime', 'value'].includes(key)),
            ),
          ),
        ),
      }),
    ),
    hazards: Schema.optionalKey(
      Schema.Struct({
        values: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              validTime: ISO8601IntervalSchema,
              value: Schema.Array(
                Schema.Struct({
                  phenomenon: Schema.String.check(Schema.isPattern(/^\w{2}$/)).annotate({
                    description:
                      'Hazard code. This value will correspond to a P-VTEC phenomenon code as defined in NWS Directive 10-1703.\n',
                  }),
                  significance: Schema.String.check(Schema.isPattern(/^\w$/)).annotate({
                    description:
                      'Significance code. This value will correspond to a P-VTEC significance code as defined in NWS Directive 10-1703.\nThis will most frequently be "A" for a watch or "Y" for an advisory.\n',
                  }),
                  event_number: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description:
                      'Event number. If this hazard refers to a national or regional center product (such as a Storm Prediction Center convective watch), this value will be the sequence number of that product.\n',
                  }),
                }).annotate({ description: 'A value object representing an expected hazard.' }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['validTime', 'value'].includes(key)),
            ),
          ),
        ),
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          [
            '@context',
            'geometry',
            '@id',
            '@type',
            'updateTime',
            'validTimes',
            'elevation',
            'forecastOffice',
            'gridId',
            'gridX',
            'gridY',
            'weather',
            'hazards',
          ].includes(key) ||
          Schema.is(Schema.toEncoded(GridpointQuantitativeValueLayerSchema))(value),
      ),
    ),
  )
  .annotate({
    description:
      'Raw forecast data for a 2.5km grid square.\nThis is a list of all potential data layers that may appear. Some layers may not be present in all areas.\n* temperature\n* dewpoint\n* maxTemperature\n* minTemperature\n* relativeHumidity\n* apparentTemperature\n* heatIndex\n* windChill\n* wetBulbGlobeTemperature\n* skyCover\n* windDirection\n* windSpeed\n* windGust\n* weather\n* hazards: Watch and advisory products in effect\n* heatRisk\n* probabilityOfPrecipitation\n* quantitativePrecipitation\n* iceAccumulation\n* snowfallAmount\n* snowLevel\n* ceilingHeight\n* visibility\n* transportWindSpeed\n* transportWindDirection\n* mixingHeight\n* hainesIndex\n* lightningActivityLevel\n* twentyFootWindSpeed\n* twentyFootWindDirection\n* waveHeight\n* wavePeriod\n* waveDirection\n* primarySwellHeight\n* primarySwellDirection\n* secondarySwellHeight\n* secondarySwellDirection\n* wavePeriod2\n* windWaveHeight\n* dispersionIndex\n* pressure: Barometric pressure\n* probabilityOfTropicalStormWinds\n* probabilityOfHurricaneWinds\n* potentialOf15mphWinds\n* potentialOf25mphWinds\n* potentialOf35mphWinds\n* potentialOf45mphWinds\n* potentialOf20mphWindGusts\n* potentialOf30mphWindGusts\n* potentialOf40mphWindGusts\n* potentialOf50mphWindGusts\n* potentialOf60mphWindGusts\n* grasslandFireDangerIndex\n* probabilityOfThunder\n* davisStabilityIndex\n* atmosphericDispersionIndex\n* lowVisibilityOccurrenceRiskIndex\n* stability\n* redFlagThreatIndex\n',
  })

export type Gridpoint = Schema.Schema.Type<typeof GridpointSchema>

export const GridpointGeoJsonSchema = (() => {
  const M0 = GeoJsonFeatureSchema
  const M1 = Schema.Struct({ properties: Schema.optionalKey(GridpointSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type GridpointGeoJson = Schema.Schema.Type<typeof GridpointGeoJsonSchema>

export const GridpointJsonLdSchema = GridpointSchema

export type GridpointJsonLd = Schema.Schema.Type<typeof GridpointJsonLdSchema>

export const GridpointForecastUnitsSchema = Schema.Literals(['us', 'si'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('us')))
  .annotate({ description: 'Denotes the units used in the textual portions of the forecast.' })

export type GridpointForecastUnits = Schema.Schema.Type<typeof GridpointForecastUnitsSchema>

export const Gridpoint12hForecastPeriodSchema = Schema.StructWithRest(
  Schema.Struct({
    number: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description: 'Sequential period number.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A textual identifier for the period. This value will not be present for hourly forecasts.\n',
        jsonSchemaExamples: ['Tuesday Night'],
      }),
    ),
    startTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The starting time that this forecast period is valid for.' }),
    ),
    endTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The ending time that this forecast period is valid for.' }),
    ),
    isDaytime: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether this period is daytime or nighttime.',
      }),
    ),
    temperature: Schema.optionalKey(
      Schema.Union([QuantitativeValueSchema, Schema.Number.check(Schema.isInt())]).annotate({
        description:
          'High/low temperature for the period, depending on whether the period is day or night.\nThis property as an integer value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.\n',
      }),
    ),
    temperatureUnit: Schema.optionalKey(
      Schema.Literals(['F', 'C']).annotate({
        description:
          'The unit of the temperature value (Fahrenheit or Celsius).\nThis property is deprecated. Future versions will indicate the unit within the quantitative value object for the temperature property. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.\n',
        jsonSchemaDeprecated: true,
      }),
    ),
    temperatureTrend: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['rising', 'falling'])).annotate({
        description:
          'If not null, indicates a non-diurnal temperature trend for the period (either rising temperature overnight, or falling temperature during the day)\n',
      }),
    ),
    probabilityOfPrecipitation: Schema.optionalKey(
      QuantitativeValueSchema.annotate({
        description: 'Probability of precipitation for the period.',
      }),
    ),
    windSpeed: Schema.optionalKey(
      Schema.Union([QuantitativeValueSchema, Schema.String]).annotate({
        description:
          'Wind speed for the period.\nThis property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.\n',
      }),
    ),
    windGust: Schema.optionalKey(
      Schema.Union([QuantitativeValueSchema, Schema.String, Schema.Null]).annotate({
        description:
          'Peak wind gust for the period.\nThis property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.\n',
      }),
    ),
    windDirection: Schema.optionalKey(
      Schema.Literals([
        'N',
        'NNE',
        'NE',
        'ENE',
        'E',
        'ESE',
        'SE',
        'SSE',
        'S',
        'SSW',
        'SW',
        'WSW',
        'W',
        'WNW',
        'NW',
        'NNW',
      ]).annotate({
        description:
          'The prevailing direction of the wind for the period, using a 16-point compass.',
      }),
    ),
    icon: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'A link to an icon representing the forecast summary.',
        jsonSchemaDeprecated: true,
      }),
    ),
    shortForecast: Schema.optionalKey(
      Schema.String.annotate({ description: 'A brief textual forecast summary for the period.' }),
    ),
    detailedForecast: Schema.optionalKey(
      Schema.String.annotate({ description: 'A detailed textual forecast for the period.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'number',
          'name',
          'startTime',
          'endTime',
          'isDaytime',
          'temperature',
          'temperatureUnit',
          'temperatureTrend',
          'probabilityOfPrecipitation',
          'windSpeed',
          'windGust',
          'windDirection',
          'icon',
          'shortForecast',
          'detailedForecast',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'An object containing forecast information for a specific time period (generally 12-hour or 1-hour).\n',
  })

export type Gridpoint12hForecastPeriod = Schema.Schema.Type<typeof Gridpoint12hForecastPeriodSchema>

export const Gridpoint12hForecastSchema = Schema.StructWithRest(
  Schema.Struct({
    '@context': Schema.optionalKey(JsonLdContextSchema),
    geometry: Schema.optionalKey(GeometryStringSchema),
    units: Schema.optionalKey(GridpointForecastUnitsSchema),
    forecastGenerator: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The internal generator class used to create the forecast text (used for NWS debugging).',
      }),
    ),
    generatedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The time this forecast data was generated.' }),
    ),
    updateTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The last update time of the data this forecast was generated from.',
      }),
    ),
    validTimes: Schema.optionalKey(ISO8601IntervalSchema),
    elevation: Schema.optionalKey(QuantitativeValueSchema),
    periods: Schema.optionalKey(
      Schema.Array(Gridpoint12hForecastPeriodSchema).annotate({
        description: 'An array of forecast periods.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          '@context',
          'geometry',
          'units',
          'forecastGenerator',
          'generatedAt',
          'updateTime',
          'validTimes',
          'elevation',
          'periods',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A multi-day forecast for a 2.5km grid square.' })

export type Gridpoint12hForecast = Schema.Schema.Type<typeof Gridpoint12hForecastSchema>

export const GridpointHourlyForecastPeriodSchema = Schema.StructWithRest(
  Schema.Struct({
    number: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description: 'Sequential period number.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A textual identifier for the period. This value will not be present for hourly forecasts.\n',
        jsonSchemaExamples: ['Tuesday Night'],
      }),
    ),
    startTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The starting time that this forecast period is valid for.' }),
    ),
    endTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The ending time that this forecast period is valid for.' }),
    ),
    isDaytime: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether this period is daytime or nighttime.',
      }),
    ),
    temperature: Schema.optionalKey(
      Schema.Union([QuantitativeValueSchema, Schema.Number.check(Schema.isInt())]).annotate({
        description:
          'High/low temperature for the period, depending on whether the period is day or night.\nThis property as an integer value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.\n',
      }),
    ),
    temperatureUnit: Schema.optionalKey(
      Schema.Literals(['F', 'C']).annotate({
        description:
          'The unit of the temperature value (Fahrenheit or Celsius).\nThis property is deprecated. Future versions will indicate the unit within the quantitative value object for the temperature property. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.\n',
        jsonSchemaDeprecated: true,
      }),
    ),
    temperatureTrend: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['rising', 'falling'])).annotate({
        description:
          'If not null, indicates a non-diurnal temperature trend for the period (either rising temperature overnight, or falling temperature during the day)\n',
      }),
    ),
    probabilityOfPrecipitation: Schema.optionalKey(
      QuantitativeValueSchema.annotate({
        description: 'Probability of precipitation for the period.',
      }),
    ),
    dewpoint: Schema.optionalKey(
      QuantitativeValueSchema.annotate({
        description: 'Dewpoint. Only provided in hourly forecasts.\n',
      }),
    ),
    relativeHumidity: Schema.optionalKey(
      QuantitativeValueSchema.annotate({
        description: 'Relative humidity. Only provided in hourly forecasts.\n',
      }),
    ),
    windSpeed: Schema.optionalKey(
      Schema.Union([QuantitativeValueSchema, Schema.String]).annotate({
        description:
          'Wind speed for the period.\nThis property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.\n',
      }),
    ),
    windGust: Schema.optionalKey(
      Schema.Union([QuantitativeValueSchema, Schema.String, Schema.Null]).annotate({
        description:
          'Peak wind gust for the period.\nThis property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.\n',
      }),
    ),
    windDirection: Schema.optionalKey(
      Schema.Literals([
        'N',
        'NNE',
        'NE',
        'ENE',
        'E',
        'ESE',
        'SE',
        'SSE',
        'S',
        'SSW',
        'SW',
        'WSW',
        'W',
        'WNW',
        'NW',
        'NNW',
      ]).annotate({
        description:
          'The prevailing direction of the wind for the period, using a 16-point compass.',
      }),
    ),
    icon: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'A link to an icon representing the forecast summary.',
        jsonSchemaDeprecated: true,
      }),
    ),
    shortForecast: Schema.optionalKey(
      Schema.String.annotate({ description: 'A brief textual forecast summary for the period.' }),
    ),
    detailedForecast: Schema.optionalKey(
      Schema.String.annotate({ description: 'A detailed textual forecast for the period.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'number',
          'name',
          'startTime',
          'endTime',
          'isDaytime',
          'temperature',
          'temperatureUnit',
          'temperatureTrend',
          'probabilityOfPrecipitation',
          'dewpoint',
          'relativeHumidity',
          'windSpeed',
          'windGust',
          'windDirection',
          'icon',
          'shortForecast',
          'detailedForecast',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'An object containing forecast information for a specific time period (generally 12-hour or 1-hour).\n',
  })

export type GridpointHourlyForecastPeriod = Schema.Schema.Type<
  typeof GridpointHourlyForecastPeriodSchema
>

export const GridpointHourlyForecastSchema = Schema.StructWithRest(
  Schema.Struct({
    '@context': Schema.optionalKey(JsonLdContextSchema),
    geometry: Schema.optionalKey(GeometryStringSchema),
    units: Schema.optionalKey(GridpointForecastUnitsSchema),
    forecastGenerator: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The internal generator class used to create the forecast text (used for NWS debugging).',
      }),
    ),
    generatedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The time this forecast data was generated.' }),
    ),
    updateTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The last update time of the data this forecast was generated from.',
      }),
    ),
    validTimes: Schema.optionalKey(ISO8601IntervalSchema),
    elevation: Schema.optionalKey(QuantitativeValueSchema),
    periods: Schema.optionalKey(
      Schema.Array(GridpointHourlyForecastPeriodSchema).annotate({
        description: 'An array of forecast periods.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          '@context',
          'geometry',
          'units',
          'forecastGenerator',
          'generatedAt',
          'updateTime',
          'validTimes',
          'elevation',
          'periods',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An hourly forecast for a 2.5km grid square.' })

export type GridpointHourlyForecast = Schema.Schema.Type<typeof GridpointHourlyForecastSchema>

export const Gridpoint12hForecastGeoJsonSchema = (() => {
  const M0 = GeoJsonFeatureSchema
  const M1 = Schema.Struct({ properties: Schema.optionalKey(Gridpoint12hForecastSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Gridpoint12hForecastGeoJson = Schema.Schema.Type<
  typeof Gridpoint12hForecastGeoJsonSchema
>

export const GridpointHourlyForecastGeoJsonSchema = (() => {
  const M0 = GeoJsonFeatureSchema
  const M1 = Schema.Struct({ properties: Schema.optionalKey(GridpointHourlyForecastSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type GridpointHourlyForecastGeoJson = Schema.Schema.Type<
  typeof GridpointHourlyForecastGeoJsonSchema
>

export const Gridpoint12hForecastJsonLdSchema = (() => {
  const M0 = Gridpoint12hForecastSchema
  const M1 = Schema.Struct({ '@context': JsonLdContextSchema, geometry: GeometryStringSchema })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Gridpoint12hForecastJsonLd = Schema.Schema.Type<typeof Gridpoint12hForecastJsonLdSchema>

export const GridpointHourlyForecastJsonLdSchema = (() => {
  const M0 = GridpointHourlyForecastSchema
  const M1 = Schema.Struct({ '@context': JsonLdContextSchema, geometry: GeometryStringSchema })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type GridpointHourlyForecastJsonLd = Schema.Schema.Type<
  typeof GridpointHourlyForecastJsonLdSchema
>

export const ISO8601DurationSchema = Schema.String.check(
  Schema.isPattern(/^P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?$/),
).annotate({ description: 'A time duration in ISO 8601 format.', jsonSchemaExamples: ['P2DT12H'] })

export type ISO8601Duration = Schema.Schema.Type<typeof ISO8601DurationSchema>

export const LandRegionCodeSchema = Schema.Literals(['AR', 'CR', 'ER', 'PR', 'SR', 'WR']).annotate({
  description:
    'Land region code. These correspond to the six NWS regional headquarters:\n* AR: Alaska Region\n* CR: Central Region\n* ER: Eastern Region\n* PR: Pacific Region\n* SR: Southern Region\n* WR: Western Region\n',
})

export type LandRegionCode = Schema.Schema.Type<typeof LandRegionCodeSchema>

export const MarineRegionCodeSchema = Schema.Literals([
  'AL',
  'AT',
  'GL',
  'GM',
  'PA',
  'PI',
]).annotate({
  description:
    'Marine region code. These are groups of marine areas combined.\n* AL: Alaska waters (PK)\n* AT: Atlantic Ocean (AM, AN)\n* GL: Great Lakes (LC, LE, LH, LM, LO, LS, SL)\n* GM: Gulf of Mexico (GM)\n* PA: Eastern Pacific Ocean and U.S. West Coast (PZ)\n* PI: Central and Western Pacific (PH, PM, PS)\n',
})

export type MarineRegionCode = Schema.Schema.Type<typeof MarineRegionCodeSchema>

export const MetarPhenomenonSchema = Schema.StructWithRest(
  Schema.Struct({
    intensity: Schema.NullOr(Schema.Literals(['light', 'heavy'])),
    modifier: Schema.NullOr(
      Schema.Literals([
        'patches',
        'blowing',
        'low_drifting',
        'freezing',
        'shallow',
        'partial',
        'showers',
      ]),
    ),
    weather: Schema.Literals([
      'fog_mist',
      'dust_storm',
      'dust',
      'drizzle',
      'funnel_cloud',
      'fog',
      'smoke',
      'hail',
      'snow_pellets',
      'haze',
      'ice_crystals',
      'ice_pellets',
      'dust_whirls',
      'spray',
      'rain',
      'sand',
      'snow_grains',
      'snow',
      'squalls',
      'sand_storm',
      'thunderstorms',
      'unknown',
      'volcanic_ash',
    ]),
    rawString: Schema.String,
    inVicinity: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['intensity', 'modifier', 'weather', 'rawString', 'inVicinity'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An object representing a decoded METAR phenomenon string.' })

export type MetarPhenomenon = Schema.Schema.Type<typeof MetarPhenomenonSchema>

export const MetarSkyCoverageSchema = Schema.Literals([
  'OVC',
  'BKN',
  'SCT',
  'FEW',
  'SKC',
  'CLR',
  'VV',
])

export type MetarSkyCoverage = Schema.Schema.Type<typeof MetarSkyCoverageSchema>

export const NWSConnectDocumentMetadataSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  startTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time when the document becomes active. ISO8601 datetime.' }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time when the document becomes inactive. ISO8601 datetime.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the document was last updated. ISO8601 datetime.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'A short title.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A longer description and/or caption.' }),
  ),
  priority: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'An indicator that a weather story should be emphasized.',
    }),
  ),
  download: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL of the media content for the weather story.',
    }),
  ),
}).annotate({ description: 'Metadata for an NWS Connect document.' })

export type NWSConnectDocumentMetadata = Schema.Schema.Type<typeof NWSConnectDocumentMetadataSchema>

export const NWSForecastOfficeIdSchema = Schema.Literals([
  'AKQ',
  'ALY',
  'BGM',
  'BOX',
  'BTV',
  'BUF',
  'CAE',
  'CAR',
  'CHS',
  'CLE',
  'CTP',
  'GSP',
  'GYX',
  'ILM',
  'ILN',
  'LWX',
  'MHX',
  'OKX',
  'PBZ',
  'PHI',
  'RAH',
  'RLX',
  'RNK',
  'ABQ',
  'AMA',
  'BMX',
  'BRO',
  'CRP',
  'EPZ',
  'EWX',
  'FFC',
  'FWD',
  'HGX',
  'HUN',
  'JAN',
  'JAX',
  'KEY',
  'LCH',
  'LIX',
  'LUB',
  'LZK',
  'MAF',
  'MEG',
  'MFL',
  'MLB',
  'MOB',
  'MRX',
  'OHX',
  'OUN',
  'SHV',
  'SJT',
  'SJU',
  'TAE',
  'TBW',
  'TSA',
  'ABR',
  'APX',
  'ARX',
  'BIS',
  'BOU',
  'CYS',
  'DDC',
  'DLH',
  'DMX',
  'DTX',
  'DVN',
  'EAX',
  'FGF',
  'FSD',
  'GID',
  'GJT',
  'GLD',
  'GRB',
  'GRR',
  'ICT',
  'ILX',
  'IND',
  'IWX',
  'JKL',
  'LBF',
  'LMK',
  'LOT',
  'LSX',
  'MKX',
  'MPX',
  'MQT',
  'OAX',
  'PAH',
  'PUB',
  'RIW',
  'SGF',
  'TOP',
  'UNR',
  'BOI',
  'BYZ',
  'EKA',
  'FGZ',
  'GGW',
  'HNX',
  'LKN',
  'LOX',
  'MFR',
  'MSO',
  'MTR',
  'OTX',
  'PDT',
  'PIH',
  'PQR',
  'PSR',
  'REV',
  'SEW',
  'SGX',
  'SLC',
  'STO',
  'TFX',
  'TWC',
  'VEF',
  'AER',
  'AFC',
  'AFG',
  'AJK',
  'ALU',
  'GUM',
  'HPA',
  'HFO',
  'PPG',
  'PQE',
  'PQW',
  'STU',
  'NH1',
  'NH2',
  'ONA',
  'ONP',
]).annotate({ description: 'Three-letter identifier for a NWS office.' })

export type NWSForecastOfficeId = Schema.Schema.Type<typeof NWSForecastOfficeIdSchema>

export const NWSNationalHQIdSchema = Schema.Literal('NWS').annotate({
  description: 'Three-letter identifier for NWS National HQ.',
})

export type NWSNationalHQId = Schema.Schema.Type<typeof NWSNationalHQIdSchema>

export const NWSRegionalHQIdSchema = Schema.Literals([
  'ARH',
  'CRH',
  'ERH',
  'PRH',
  'SRH',
  'WRH',
]).annotate({ description: 'Three-letter identifier for a NWS Regional HQ.' })

export type NWSRegionalHQId = Schema.Schema.Type<typeof NWSRegionalHQIdSchema>

export const NWSOfficeIdSchema = Schema.Union([
  NWSForecastOfficeIdSchema,
  NWSRegionalHQIdSchema,
  NWSNationalHQIdSchema,
])

export type NWSOfficeId = Schema.Schema.Type<typeof NWSOfficeIdSchema>

export const NWSZoneTypeSchema = Schema.Literals([
  'land',
  'marine',
  'forecast',
  'public',
  'coastal',
  'offshore',
  'fire',
  'county',
])

export type NWSZoneType = Schema.Schema.Type<typeof NWSZoneTypeSchema>

export const ObservationSchema = Schema.StructWithRest(
  Schema.Struct({
    '@context': Schema.optionalKey(JsonLdContextSchema),
    geometry: Schema.optionalKey(GeometryStringSchema),
    '@id': Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    '@type': Schema.optionalKey(Schema.Literal('wx:ObservationStation')),
    elevation: Schema.optionalKey(QuantitativeValueSchema),
    station: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    stationId: Schema.optionalKey(Schema.String),
    stationName: Schema.optionalKey(Schema.String),
    timestamp: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    rawMessage: Schema.optionalKey(Schema.String),
    textDescription: Schema.optionalKey(Schema.String),
    icon: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ).annotate({ jsonSchemaDeprecated: true }),
    ),
    presentWeather: Schema.optionalKey(Schema.Array(MetarPhenomenonSchema)),
    temperature: Schema.optionalKey(QuantitativeValueSchema),
    dewpoint: Schema.optionalKey(QuantitativeValueSchema),
    windDirection: Schema.optionalKey(QuantitativeValueSchema),
    windSpeed: Schema.optionalKey(QuantitativeValueSchema),
    windGust: Schema.optionalKey(QuantitativeValueSchema),
    barometricPressure: Schema.optionalKey(QuantitativeValueSchema),
    seaLevelPressure: Schema.optionalKey(QuantitativeValueSchema),
    visibility: Schema.optionalKey(QuantitativeValueSchema),
    maxTemperatureLast24Hours: Schema.optionalKey(QuantitativeValueSchema),
    minTemperatureLast24Hours: Schema.optionalKey(QuantitativeValueSchema),
    precipitationLastHour: Schema.optionalKey(QuantitativeValueSchema),
    precipitationLast3Hours: Schema.optionalKey(QuantitativeValueSchema),
    precipitationLast6Hours: Schema.optionalKey(QuantitativeValueSchema),
    relativeHumidity: Schema.optionalKey(QuantitativeValueSchema),
    windChill: Schema.optionalKey(QuantitativeValueSchema),
    heatIndex: Schema.optionalKey(QuantitativeValueSchema),
    cloudLayers: Schema.optionalKey(
      Schema.NullOr(
        Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({ base: QuantitativeValueSchema, amount: MetarSkyCoverageSchema }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['base', 'amount'].includes(key)),
            ),
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        '@context',
        'geometry',
        '@id',
        '@type',
        'elevation',
        'station',
        'stationId',
        'stationName',
        'timestamp',
        'rawMessage',
        'textDescription',
        'icon',
        'presentWeather',
        'temperature',
        'dewpoint',
        'windDirection',
        'windSpeed',
        'windGust',
        'barometricPressure',
        'seaLevelPressure',
        'visibility',
        'maxTemperatureLast24Hours',
        'minTemperatureLast24Hours',
        'precipitationLastHour',
        'precipitationLast3Hours',
        'precipitationLast6Hours',
        'relativeHumidity',
        'windChill',
        'heatIndex',
        'cloudLayers',
      ].includes(key),
    ),
  ),
)

export type Observation = Schema.Schema.Type<typeof ObservationSchema>

export const ObservationGeoJsonSchema = (() => {
  const M0 = GeoJsonFeatureSchema
  const M1 = Schema.Struct({ properties: Schema.optionalKey(ObservationSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ObservationGeoJson = Schema.Schema.Type<typeof ObservationGeoJsonSchema>

export const ObservationJsonLdSchema = ObservationSchema

export type ObservationJsonLd = Schema.Schema.Type<typeof ObservationJsonLdSchema>

export const ObservationCollectionGeoJsonSchema = (() => {
  const M0 = GeoJsonFeatureCollectionSchema
  const M1 = Schema.Struct({
    features: Schema.optionalKey(
      Schema.Array(Schema.Struct({ properties: Schema.optionalKey(ObservationSchema) })),
    ),
    pagination: Schema.optionalKey(PaginationInfoSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ObservationCollectionGeoJson = Schema.Schema.Type<
  typeof ObservationCollectionGeoJsonSchema
>

export const ObservationCollectionJsonLdSchema = Schema.StructWithRest(
  Schema.Struct({
    '@context': Schema.optionalKey(JsonLdContextSchema),
    '@graph': Schema.optionalKey(Schema.Array(ObservationSchema)),
    pagination: Schema.optionalKey(PaginationInfoSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['@context', '@graph', 'pagination'].includes(key)),
  ),
)

export type ObservationCollectionJsonLd = Schema.Schema.Type<
  typeof ObservationCollectionJsonLdSchema
>

export const ObservationStationSchema = Schema.StructWithRest(
  Schema.Struct({
    '@context': Schema.optionalKey(JsonLdContextSchema),
    geometry: Schema.optionalKey(GeometryStringSchema),
    '@id': Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    '@type': Schema.optionalKey(Schema.Literal('wx:ObservationStation')),
    elevation: Schema.optionalKey(QuantitativeValueSchema),
    stationIdentifier: Schema.optionalKey(Schema.String),
    name: Schema.optionalKey(Schema.String),
    timeZone: Schema.optionalKey(Schema.String),
    provider: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The data provider for this station. E.g., "ASOS," "MesoWest," etc.',
      }),
    ),
    subProvider: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The sub-provider of for this station. E.g., "FAA," "DOT," etc.',
      }),
    ),
    forecast: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'A link to the NWS public forecast zone containing this station.',
      }),
    ),
    county: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'A link to the NWS county zone containing this station.',
      }),
    ),
    fireWeatherZone: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'A link to the NWS fire weather forecast zone containing this station.',
      }),
    ),
    distance: Schema.optionalKey(QuantitativeValueSchema),
    bearing: Schema.optionalKey(QuantitativeValueSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        '@context',
        'geometry',
        '@id',
        '@type',
        'elevation',
        'stationIdentifier',
        'name',
        'timeZone',
        'provider',
        'subProvider',
        'forecast',
        'county',
        'fireWeatherZone',
        'distance',
        'bearing',
      ].includes(key),
    ),
  ),
)

export type ObservationStation = Schema.Schema.Type<typeof ObservationStationSchema>

export const ObservationStationGeoJsonSchema = (() => {
  const M0 = GeoJsonFeatureSchema
  const M1 = Schema.Struct({ properties: Schema.optionalKey(ObservationStationSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ObservationStationGeoJson = Schema.Schema.Type<typeof ObservationStationGeoJsonSchema>

export const ObservationStationJsonLdSchema = (() => {
  const M0 = ObservationStationSchema
  const M1 = Schema.Struct({ '@context': JsonLdContextSchema, geometry: GeometryStringSchema })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ObservationStationJsonLd = Schema.Schema.Type<typeof ObservationStationJsonLdSchema>

export const ObservationStationCollectionGeoJsonSchema = (() => {
  const M0 = GeoJsonFeatureCollectionSchema
  const M1 = Schema.Struct({
    features: Schema.optionalKey(
      Schema.Array(Schema.Struct({ properties: Schema.optionalKey(ObservationStationSchema) })),
    ),
    observationStations: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
    ),
    pagination: Schema.optionalKey(PaginationInfoSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ObservationStationCollectionGeoJson = Schema.Schema.Type<
  typeof ObservationStationCollectionGeoJsonSchema
>

export const ObservationStationCollectionJsonLdSchema = Schema.StructWithRest(
  Schema.Struct({
    '@context': Schema.optionalKey(JsonLdContextSchema),
    '@graph': Schema.optionalKey(Schema.Array(ObservationStationSchema)),
    observationStations: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
    ),
    pagination: Schema.optionalKey(PaginationInfoSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['@context', '@graph', 'observationStations', 'pagination'].includes(key),
    ),
  ),
)

export type ObservationStationCollectionJsonLd = Schema.Schema.Type<
  typeof ObservationStationCollectionJsonLdSchema
>

export const OfficeBriefingSchema = NWSConnectDocumentMetadataSchema

export type OfficeBriefing = Schema.Schema.Type<typeof OfficeBriefingSchema>

export const OfficeHeadlineSchema = Schema.Struct({
  '@context': Schema.optionalKey(JsonLdContextSchema),
  '@id': Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  id: Schema.optionalKey(Schema.String),
  office: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  important: Schema.optionalKey(Schema.Boolean),
  issuanceTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  link: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  name: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
  content: Schema.optionalKey(Schema.String),
})

export type OfficeHeadline = Schema.Schema.Type<typeof OfficeHeadlineSchema>

export const OfficeHeadlineCollectionSchema = Schema.StructWithRest(
  Schema.Struct({ '@context': JsonLdContextSchema, '@graph': Schema.Array(OfficeHeadlineSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['@context', '@graph'].includes(key)),
  ),
)

export type OfficeHeadlineCollection = Schema.Schema.Type<typeof OfficeHeadlineCollectionSchema>

export const OfficeWeatherStorySchema = (() => {
  const M0 = NWSConnectDocumentMetadataSchema
  const M1 = Schema.Struct({
    altText: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Alternative text description of the content of the image for assistive technology.',
      }),
    ),
    order: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(7),
      ).annotate({
        description:
          'The order in which a weather story should be displayed. Unique for each object.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type OfficeWeatherStory = Schema.Schema.Type<typeof OfficeWeatherStorySchema>

export const OfficeWeatherStoryCollectionSchema = Schema.Array(OfficeWeatherStorySchema)

export type OfficeWeatherStoryCollection = Schema.Schema.Type<
  typeof OfficeWeatherStoryCollectionSchema
>

export const RelativeLocationSchema = Schema.Struct({
  city: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
  distance: Schema.optionalKey(QuantitativeValueSchema),
  bearing: Schema.optionalKey(QuantitativeValueSchema),
})

export type RelativeLocation = Schema.Schema.Type<typeof RelativeLocationSchema>

export const RelativeLocationGeoJsonSchema = (() => {
  const M0 = GeoJsonFeatureSchema
  const M1 = Schema.Struct({ properties: Schema.optionalKey(RelativeLocationSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type RelativeLocationGeoJson = Schema.Schema.Type<typeof RelativeLocationGeoJsonSchema>

export const RelativeLocationJsonLdSchema = (() => {
  const M0 = RelativeLocationSchema
  const M1 = Schema.Struct({ geometry: GeometryStringSchema })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type RelativeLocationJsonLd = Schema.Schema.Type<typeof RelativeLocationJsonLdSchema>

export const PointSchema = Schema.Struct({
  '@context': Schema.optionalKey(JsonLdContextSchema),
  geometry: Schema.optionalKey(GeometryStringSchema),
  '@id': Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  '@type': Schema.optionalKey(Schema.Literal('wx:Point')),
  cwa: Schema.optionalKey(NWSForecastOfficeIdSchema),
  type: Schema.optionalKey(
    Schema.Literals(['land', 'marine']).annotate({
      description: 'Whether the specific point is on land or marine',
    }),
  ),
  forecastOffice: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  gridId: Schema.optionalKey(NWSForecastOfficeIdSchema),
  gridX: Schema.optionalKey(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  gridY: Schema.optionalKey(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  forecast: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  forecastHourly: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  forecastGridData: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  observationStations: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  relativeLocation: Schema.optionalKey(
    Schema.Union([RelativeLocationGeoJsonSchema, RelativeLocationJsonLdSchema]),
  ),
  forecastZone: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  county: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  fireWeatherZone: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  timeZone: Schema.optionalKey(Schema.String),
  radarStation: Schema.optionalKey(Schema.String),
  astronomicalData: Schema.optionalKey(AstronomicalDataSchema),
  nwr: Schema.optionalKey(
    Schema.Struct({
      transmitter: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Transmitter callsign' }),
      ),
      sameCode: Schema.optionalKey(
        Schema.String.annotate({ description: "The SAME code of this point's county" }),
      ),
      areaBroadcast: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ).annotate({ description: 'A link to the area NWR broadcast from this transmitter' }),
      ),
      pointBroadcast: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ).annotate({ description: 'A link to the local NWR broadcast for this point' }),
      ),
    }).annotate({ description: 'NOAA Weather Radio metadata for this point' }),
  ),
})

export type Point = Schema.Schema.Type<typeof PointSchema>

export const PointGeoJsonSchema = (() => {
  const M0 = GeoJsonFeatureSchema
  const M1 = Schema.Struct({ properties: Schema.optionalKey(PointSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PointGeoJson = Schema.Schema.Type<typeof PointGeoJsonSchema>

export const PointJsonLdSchema = (() => {
  const M0 = PointSchema
  const M1 = Schema.Struct({ '@context': JsonLdContextSchema, geometry: GeometryStringSchema })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PointJsonLd = Schema.Schema.Type<typeof PointJsonLdSchema>

export const PointStringSchema = Schema.String.check(
  Schema.isPattern(/^(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)$/),
)

export type PointString = Schema.Schema.Type<typeof PointStringSchema>

export const ProblemDetailSchema = Schema.Struct({
  type: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))
    .pipe(Schema.withDecodingDefault(Effect.succeed('about:blank')))
    .annotate({
      description:
        'A URI reference (RFC 3986) that identifies the problem type. This is only an identifier and is not necessarily a resolvable URL.\n',
      jsonSchemaExamples: ['urn:noaa:nws:api:UnexpectedProblem'],
    }),
  title: Schema.String.annotate({
    description: 'A short, human-readable summary of the problem type.',
    jsonSchemaExamples: ['Unexpected Problem'],
  }),
  status: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(100),
    Schema.isLessThanOrEqualTo(999),
  ).annotate({
    description:
      'The HTTP status code (RFC 7231, Section 6) generated by the origin server for this occurrence of the problem.\n',
    jsonSchemaExamples: [500],
  }),
  detail: Schema.String.annotate({
    description: 'A human-readable explanation specific to this occurrence of the problem.',
    jsonSchemaExamples: ['An unexpected problem has occurred.'],
  }),
  instance: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description:
      'A URI reference (RFC 3986) that identifies the specific occurrence of the problem. This is only an identifier and is not necessarily a resolvable URL.\n',
    jsonSchemaExamples: ['urn:noaa:nws:api:request:493c3a1d-f87e-407f-ae2c-24483f5aab63'],
  }),
  correlationId: Schema.String.annotate({
    description:
      'A unique identifier for the request, used for NWS debugging purposes. Please include this identifier with any correspondence to help us investigate your issue.\n',
    jsonSchemaExamples: ['493c3a1d-f87e-407f-ae2c-24483f5aab63'],
  }),
}).annotate({
  description:
    'Detail about an error. This document conforms to RFC 7807 (Problem Details for HTTP APIs).',
})

export type ProblemDetail = Schema.Schema.Type<typeof ProblemDetailSchema>

export const RegionCodeSchema = Schema.Union([LandRegionCodeSchema, MarineRegionCodeSchema])

export type RegionCode = Schema.Schema.Type<typeof RegionCodeSchema>

export const SigmetSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
    issueTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    fir: Schema.optionalKey(Schema.NullOr(Schema.String)),
    atsu: Schema.optionalKey(ATSUIdentifierSchema),
    sequence: Schema.optionalKey(Schema.NullOr(Schema.String)),
    phenomenon: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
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
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'issueTime', 'fir', 'atsu', 'sequence', 'phenomenon', 'start', 'end'].includes(key),
    ),
  ),
)

export type Sigmet = Schema.Schema.Type<typeof SigmetSchema>

export const SigmetGeoJsonSchema = (() => {
  const M0 = GeoJsonFeatureSchema
  const M1 = Schema.Struct({ properties: Schema.optionalKey(SigmetSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SigmetGeoJson = Schema.Schema.Type<typeof SigmetGeoJsonSchema>

export const SigmetCollectionGeoJsonSchema = (() => {
  const M0 = GeoJsonFeatureCollectionSchema
  const M1 = Schema.Struct({ features: Schema.optionalKey(Schema.Array(SigmetGeoJsonSchema)) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SigmetCollectionGeoJson = Schema.Schema.Type<typeof SigmetCollectionGeoJsonSchema>

export const SigmetSequenceNumberSchema = Schema.String

export type SigmetSequenceNumber = Schema.Schema.Type<typeof SigmetSequenceNumberSchema>

export const TextProductSchema = Schema.StructWithRest(
  Schema.Struct({
    '@context': Schema.optionalKey(JsonLdContextSchema),
    '@id': Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    id: Schema.optionalKey(Schema.String),
    wmoCollectiveId: Schema.optionalKey(Schema.String),
    issuingOffice: Schema.optionalKey(Schema.String),
    issuanceTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    productCode: Schema.optionalKey(Schema.String),
    productName: Schema.optionalKey(Schema.String),
    productText: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        '@context',
        '@id',
        'id',
        'wmoCollectiveId',
        'issuingOffice',
        'issuanceTime',
        'productCode',
        'productName',
        'productText',
      ].includes(key),
    ),
  ),
)

export type TextProduct = Schema.Schema.Type<typeof TextProductSchema>

export const TextProductCollectionSchema = Schema.StructWithRest(
  Schema.Struct({
    '@context': Schema.optionalKey(JsonLdContextSchema),
    '@graph': Schema.optionalKey(Schema.Array(TextProductSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['@context', '@graph'].includes(key)),
  ),
)

export type TextProductCollection = Schema.Schema.Type<typeof TextProductCollectionSchema>

export const TextProductTypeCollectionSchema = Schema.StructWithRest(
  Schema.Struct({
    '@context': Schema.optionalKey(JsonLdContextSchema),
    '@graph': Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({ productCode: Schema.String, productName: Schema.String }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['productCode', 'productName'].includes(key)),
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['@context', '@graph'].includes(key)),
  ),
)

export type TextProductTypeCollection = Schema.Schema.Type<typeof TextProductTypeCollectionSchema>

export const TextProductLocationCollectionSchema = Schema.StructWithRest(
  Schema.Struct({
    '@context': Schema.optionalKey(JsonLdContextSchema),
    locations: Schema.optionalKey(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['@context', 'locations'].includes(key)),
  ),
)

export type TextProductLocationCollection = Schema.Schema.Type<
  typeof TextProductLocationCollectionSchema
>

export const TimeSchema = Schema.String.check(
  Schema.isPattern(/^([01][0-9]|2[0-3])[0-5][0-9]$/),
).annotate({ description: 'A time (in HHMM format). This is always specified in UTC (Zulu) time.' })

export type Time = Schema.Schema.Type<typeof TimeSchema>

export const ZoneSchema = Schema.StructWithRest(
  Schema.Struct({
    '@context': Schema.optionalKey(JsonLdContextSchema),
    geometry: Schema.optionalKey(GeometryStringSchema),
    '@id': Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    '@type': Schema.optionalKey(Schema.Literal('wx:Zone')),
    id: Schema.optionalKey(NWSZoneIDSchema),
    type: Schema.optionalKey(NWSZoneTypeSchema),
    name: Schema.optionalKey(Schema.String),
    effectiveDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    expirationDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    state: Schema.optionalKey(
      Schema.Union([StateTerritoryCodeSchema, Schema.Literal(''), Schema.Null]),
    ),
    forecastOffice: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    gridIdentifier: Schema.optionalKey(Schema.String),
    awipsLocationIdentifier: Schema.optionalKey(Schema.String),
    cwa: Schema.optionalKey(
      Schema.Array(NWSForecastOfficeIdSchema).annotate({ jsonSchemaDeprecated: true }),
    ),
    forecastOffices: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate(
        { jsonSchemaDeprecated: true },
      ),
    ),
    timeZone: Schema.optionalKey(Schema.Array(Schema.String)),
    observationStations: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
    ),
    radarStation: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        '@context',
        'geometry',
        '@id',
        '@type',
        'id',
        'type',
        'name',
        'effectiveDate',
        'expirationDate',
        'state',
        'forecastOffice',
        'gridIdentifier',
        'awipsLocationIdentifier',
        'cwa',
        'forecastOffices',
        'timeZone',
        'observationStations',
        'radarStation',
      ].includes(key),
    ),
  ),
)

export type Zone = Schema.Schema.Type<typeof ZoneSchema>

export const ZoneGeoJsonSchema = (() => {
  const M0 = GeoJsonFeatureSchema
  const M1 = Schema.Struct({ properties: Schema.optionalKey(ZoneSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ZoneGeoJson = Schema.Schema.Type<typeof ZoneGeoJsonSchema>

export const ZoneJsonLdSchema = ZoneSchema

export type ZoneJsonLd = Schema.Schema.Type<typeof ZoneJsonLdSchema>

export const ZoneCollectionGeoJsonSchema = (() => {
  const M0 = GeoJsonFeatureCollectionSchema
  const M1 = Schema.Struct({
    features: Schema.optionalKey(
      Schema.Array(Schema.Struct({ properties: Schema.optionalKey(ZoneSchema) })),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ZoneCollectionGeoJson = Schema.Schema.Type<typeof ZoneCollectionGeoJsonSchema>

export const ZoneCollectionJsonLdSchema = Schema.StructWithRest(
  Schema.Struct({
    '@context': Schema.optionalKey(JsonLdContextSchema),
    '@graph': Schema.optionalKey(Schema.Array(ZoneSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['@context', '@graph'].includes(key)),
  ),
)

export type ZoneCollectionJsonLd = Schema.Schema.Type<typeof ZoneCollectionJsonLdSchema>

export const ZoneForecastSchema = Schema.StructWithRest(
  Schema.Struct({
    '@context': Schema.optionalKey(JsonLdContextSchema),
    geometry: Schema.optionalKey(GeometryStringSchema),
    zone: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'An API link to the zone this forecast is for.',
      }),
    ),
    updated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The time this zone forecast product was published.' }),
    ),
    periods: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            number: Schema.Number.check(Schema.isInt()).annotate({
              description: 'A sequential identifier number.',
            }),
            name: Schema.String.annotate({
              description: 'A textual description of the period.',
              jsonSchemaExamples: ['This Afternoon'],
            }),
            detailedForecast: Schema.String.annotate({
              description: 'A detailed textual forecast for the period.',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['number', 'name', 'detailedForecast'].includes(key)),
          ),
        ),
      ).annotate({ description: 'An array of forecast periods.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['@context', 'geometry', 'zone', 'updated', 'periods'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An object representing a zone area forecast.' })

export type ZoneForecast = Schema.Schema.Type<typeof ZoneForecastSchema>

export const ZoneForecastGeoJsonSchema = (() => {
  const M0 = GeoJsonFeatureSchema
  const M1 = Schema.Struct({ properties: Schema.optionalKey(ZoneForecastSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ZoneForecastGeoJson = Schema.Schema.Type<typeof ZoneForecastGeoJsonSchema>

export const ZoneForecastJsonLdSchema = ZoneForecastSchema

export type ZoneForecastJsonLd = Schema.Schema.Type<typeof ZoneForecastJsonLdSchema>

export const AlertAreaParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(AreaCodeSchema)),
    ),
  ),
)
export const AlertCertaintyParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(AlertCertaintySchema)),
    ),
  ),
)
export const AlertCodeParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isPattern(/^\w{3}$/)))),
    ),
  ),
)
export const AlertEventNameParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9 ]+$/)))),
    ),
  ),
)
export const AlertMessageTypeParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.Literals(['alert', 'update', 'cancel']))),
    ),
  ),
)
export const AlertPointParamsSchema = PointStringSchema
export const AlertRegionParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(MarineRegionCodeSchema)),
    ),
  ),
)
export const AlertRegionTypeParamsSchema = Schema.Literals(['land', 'marine'])
export const AlertSeverityParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(AlertSeveritySchema)),
    ),
  ),
)
export const AlertStatusParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Array(Schema.Literals(['actual', 'exercise', 'system', 'test', 'draft'])),
      ),
    ),
  ),
)
export const AlertUrgencyParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(AlertUrgencySchema)),
    ),
  ),
)
export const AlertZoneParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(NWSZoneIDSchema)),
    ),
  ),
)
export const ATSUIdentifierParamsSchema = ATSUIdentifierSchema
export const CallSignParamsSchema = Schema.String
export const DateParamsSchema = DateSchema
export const GridpointForecastFeatureFlagsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Array(Schema.Literals(['forecast_temperature_qv', 'forecast_wind_speed_qv'])),
      ),
    ),
  ),
)
export const GridpointForecastUnitsParamsSchema = GridpointForecastUnitsSchema
export const GridpointWFOParamsSchema = NWSForecastOfficeIdSchema
export const GridpointXParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
export const GridpointYParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
export const LatitudeParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
)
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
    Schema.isGreaterThanOrEqualTo(-90),
    Schema.isLessThanOrEqualTo(90),
    Schema.isMultipleOf(0.0001),
  )
export const LongitudeParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
)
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
    Schema.isGreaterThanOrEqualTo(-180),
    Schema.isLessThanOrEqualTo(180),
    Schema.isMultipleOf(0.0001),
  )
export const LimitParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(500)))
export const NWSCenterWeatherServiceUnitIdParamsSchema = NWSCenterWeatherServiceUnitIdSchema
export const NWSOfficeIdParamsSchema = NWSOfficeIdSchema
export const NWSZoneIdParamsSchema = NWSZoneIDSchema
export const ObservationStationIdParamsSchema = Schema.String
export const PaginationCursorParamsSchema = Schema.String
export const QueryDateParamsSchema = DateSchema
export const QueryStartTimeParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const QueryEndTimeParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const SigmetSequenceNumberParamsSchema = SigmetSequenceNumberSchema
export const TimeParamsSchema = TimeSchema

export const CorrelationIdHeaderSchema = Schema.String
export const RequestIdHeaderSchema = Schema.String
export const ServerIdHeaderSchema = Schema.String
export const XApiKeyHeaderSchema = Schema.String

export const UserAgentSecurityScheme = {
  type: 'apiKey',
  description:
    'We require that all consumers of the API include a User-Agent header in requests. This is due to a high number of scripts exhibiting abusive behavior (intentional or unintentional). We recommend setting the value to something that identifies your application and includes a contact email. This will help us contact you if we notice unusual behavior and also aid in troubleshooting issues.\nThe API remains open and free to use and there are no limits imposed based on the User-Agent string.\nThis mechanism will be replaced with a more typical API key system at a later date.\n',
  name: 'User-Agent',
  in: 'header',
}
export const ApiKeyAuthSecurityScheme = {
  type: 'apiKey',
  description:
    'We are testing including a more traditional API Key system on certain endpoints.  This is due to a large change in the weather.gov site.\nThe API remains open and free to use and there are no limits imposed based on the X-Api-Key string.\n',
  name: 'API-Key',
  in: 'header',
}

export const ActiveAlertCollectionResponse = {
  description: 'A collection of active alerts.',
  headers: {
    'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
    'X-Request-Id': { $ref: '#/components/headers/RequestId' },
    'X-Server-Id': { $ref: '#/components/headers/ServerId' },
  },
  content: {
    'application/geo+json': { schema: ActiveAlertCollectionGeoJsonSchema },
    'application/ld+json': { schema: ActiveAlertCollectionJsonLdSchema },
    'application/atom+xml': { schema: AlertAtomFeedSchema },
  },
  'x-url-content-negotiation-extensions': {
    json: 'application/geo+json',
    atom: 'application/atom+xml',
  },
}
export const AlertCollectionResponse = {
  description: 'A collection of alerts.',
  headers: {
    'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
    'X-Request-Id': { $ref: '#/components/headers/RequestId' },
    'X-Server-Id': { $ref: '#/components/headers/ServerId' },
  },
  content: {
    'application/geo+json': { schema: AlertCollectionGeoJsonSchema },
    'application/ld+json': { schema: AlertCollectionJsonLdSchema },
    'application/atom+xml': { schema: AlertAtomFeedSchema },
  },
  'x-url-content-negotiation-extensions': {
    json: 'application/geo+json',
    atom: 'application/atom+xml',
  },
}
export const ErrorResponse = {
  description: 'An error response.',
  headers: {
    'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
    'X-Request-Id': { $ref: '#/components/headers/RequestId' },
    'X-Server-Id': { $ref: '#/components/headers/ServerId' },
  },
  content: { 'application/problem+json': { schema: ProblemDetailSchema } },
}
export const Gridpoint12hForecastResponse = {
  description: 'A forecast for a gridpoint.',
  headers: {
    'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
    'X-Request-Id': { $ref: '#/components/headers/RequestId' },
    'X-Server-Id': { $ref: '#/components/headers/ServerId' },
  },
  content: {
    'application/geo+json': { schema: Gridpoint12hForecastGeoJsonSchema },
    'application/ld+json': { schema: Gridpoint12hForecastJsonLdSchema },
    'application/vnd.noaa.dwml+xml': { schema: {} },
  },
}
export const GridpointHourlyForecastResponse = {
  description: 'A forecast for a gridpoint.',
  headers: {
    'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
    'X-Request-Id': { $ref: '#/components/headers/RequestId' },
    'X-Server-Id': { $ref: '#/components/headers/ServerId' },
  },
  content: {
    'application/geo+json': { schema: GridpointHourlyForecastGeoJsonSchema },
    'application/ld+json': { schema: GridpointHourlyForecastJsonLdSchema },
    'application/vnd.noaa.dwml+xml': { schema: {} },
  },
}
export const ObservationResponse = {
  description: 'An observation record.',
  headers: {
    'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
    'X-Request-Id': { $ref: '#/components/headers/RequestId' },
    'X-Server-Id': { $ref: '#/components/headers/ServerId' },
  },
  content: {
    'application/geo+json': { schema: ObservationGeoJsonSchema },
    'application/ld+json': { schema: ObservationSchema },
    'application/vnd.noaa.uswx+xml': { schema: {} },
    'application/vnd.noaa.obs+xml': { schema: {} },
  },
}
export const ObservationCollectionResponse = {
  description: 'A collection of observation records.',
  headers: {
    'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
    'X-Request-Id': { $ref: '#/components/headers/RequestId' },
    'X-Server-Id': { $ref: '#/components/headers/ServerId' },
  },
  content: {
    'application/geo+json': { schema: ObservationCollectionGeoJsonSchema },
    'application/ld+json': { schema: ObservationCollectionJsonLdSchema },
  },
}
export const ObservationStationCollectionResponse = {
  description: 'A collection of observation stations.',
  headers: {
    'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
    'X-Request-Id': { $ref: '#/components/headers/RequestId' },
    'X-Server-Id': { $ref: '#/components/headers/ServerId' },
  },
  content: {
    'application/geo+json': { schema: ObservationStationCollectionGeoJsonSchema },
    'application/ld+json': { schema: ObservationStationCollectionJsonLdSchema },
  },
}

export const getAlertsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9 ]+$/)))),
        ),
      ),
      code: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(500))),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([AlertCollectionGeoJsonSchema, AlertCollectionJsonLdSchema]),
  ),
})

export const getAlertsActiveHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9 ]+$/)))),
        ),
      ),
      code: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(AlertCertaintySchema)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([ActiveAlertCollectionGeoJsonSchema, ActiveAlertCollectionJsonLdSchema]),
  ),
})

export const getAlertsActiveCountHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
          description: 'The total number of active alerts',
        }),
      ),
      land: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
          description: 'The total number of active alerts affecting land zones',
        }),
      ),
      marine: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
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
        ).annotate({ description: 'Active alerts by NWS public zone or county code' }),
      ),
    }),
  ),
})

export const getAlertsActiveZoneZoneIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ zoneId: NWSZoneIDSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Union([ActiveAlertCollectionGeoJsonSchema, ActiveAlertCollectionJsonLdSchema]),
  ),
})

export const getAlertsActiveAreaAreaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ area: AreaCodeSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Union([ActiveAlertCollectionGeoJsonSchema, ActiveAlertCollectionJsonLdSchema]),
  ),
})

export const getAlertsActiveRegionRegionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ region: MarineRegionCodeSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Union([ActiveAlertCollectionGeoJsonSchema, ActiveAlertCollectionJsonLdSchema]),
  ),
})

export const getAlertsTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      eventTypes: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'A list of recognized event types' }),
      ),
    }),
  ),
})

export const getAlertsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: AlertIdSchema })),
  response: Schema.toStandardSchemaV1(Schema.Union([AlertGeoJsonSchema, AlertJsonLdSchema])),
})

export const getAviationCwsusCwsuIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ cwsuId: NWSCenterWeatherServiceUnitIdSchema })),
  response: Schema.toStandardSchemaV1(OfficeSchema),
})

export const getAviationCwsusCwsuIdCwasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ cwsuId: NWSCenterWeatherServiceUnitIdSchema })),
  response: Schema.toStandardSchemaV1(CenterWeatherAdvisoryCollectionGeoJsonSchema),
})

export const getAviationCwsusCwsuIdCwasDateSequenceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      cwsuId: NWSCenterWeatherServiceUnitIdSchema,
      date: DateSchema,
      sequence: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(100)),
    }),
  ),
  response: Schema.toStandardSchemaV1(CenterWeatherAdvisoryGeoJsonSchema),
})

export const getAviationSigmetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
      date: Schema.optionalKey(DateSchema),
      atsu: Schema.optionalKey(ATSUIdentifierSchema),
      sequence: Schema.optionalKey(SigmetSequenceNumberSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(SigmetCollectionGeoJsonSchema),
})

export const getAviationSigmetsAtsuHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ atsu: ATSUIdentifierSchema })),
  response: Schema.toStandardSchemaV1(SigmetCollectionGeoJsonSchema),
})

export const getAviationSigmetsAtsuDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ atsu: ATSUIdentifierSchema, date: DateSchema })),
  response: Schema.toStandardSchemaV1(SigmetCollectionGeoJsonSchema),
})

export const getAviationSigmetsAtsuDateTimeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ atsu: ATSUIdentifierSchema, date: DateSchema, time: TimeSchema }),
  ),
  response: Schema.toStandardSchemaV1(SigmetGeoJsonSchema),
})

export const getGlossaryHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      '@context': Schema.optionalKey(JsonLdContextSchema),
      glossary: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            term: Schema.optionalKey(
              Schema.String.annotate({ description: 'The term being defined' }),
            ),
            definition: Schema.optionalKey(
              Schema.String.annotate({ description: 'A definition for the term' }),
            ),
          }),
        ).annotate({ description: 'A list of glossary terms' }),
      ),
    }),
  ),
})

export const getGridpointsWfoXYHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      wfo: NWSForecastOfficeIdSchema,
      x: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      y: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([GridpointGeoJsonSchema, GridpointSchema])),
})

export const getGridpointsWfoXYForecastHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      wfo: NWSForecastOfficeIdSchema,
      x: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      y: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      units: Schema.Literals(['us', 'si'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('us')))
        .annotate({
          description: 'Denotes the units used in the textual portions of the forecast.',
        }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'feature-flags': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['forecast_temperature_qv', 'forecast_wind_speed_qv'])),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([Gridpoint12hForecastGeoJsonSchema, Gridpoint12hForecastJsonLdSchema]),
  ),
})

export const getGridpointsWfoXYForecastHourlyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      wfo: NWSForecastOfficeIdSchema,
      x: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      y: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      units: Schema.Literals(['us', 'si'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('us')))
        .annotate({
          description: 'Denotes the units used in the textual portions of the forecast.',
        }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'feature-flags': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['forecast_temperature_qv', 'forecast_wind_speed_qv'])),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([GridpointHourlyForecastGeoJsonSchema, GridpointHourlyForecastJsonLdSchema]),
  ),
})

export const getGridpointsWfoXYStationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      wfo: NWSForecastOfficeIdSchema,
      x: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      y: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(500))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      ObservationStationCollectionGeoJsonSchema,
      ObservationStationCollectionJsonLdSchema,
    ]),
  ),
})

export const getIconsSetTimeOfDayFirstHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ set: Schema.String, timeOfDay: Schema.String, first: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      size: Schema.optionalKey(
        Schema.Union([
          Schema.Literals(['small', 'medium', 'large']),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(10),
              Schema.isLessThanOrEqualTo(500),
            ),
        ]),
      ),
      fontsize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2), Schema.isLessThanOrEqualTo(24)),
      ),
    }),
  ),
})

export const getIconsSetTimeOfDayFirstSecondHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      set: Schema.String,
      timeOfDay: Schema.String,
      first: Schema.String,
      second: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      size: Schema.optionalKey(
        Schema.Union([
          Schema.Literals(['small', 'medium', 'large']),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(10),
              Schema.isLessThanOrEqualTo(500),
            ),
        ]),
      ),
      fontsize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2), Schema.isLessThanOrEqualTo(24)),
      ),
    }),
  ),
})

export const getIconsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        '@context': Schema.optionalKey(JsonLdContextSchema),
        icons: Schema.Record(
          Schema.String,
          Schema.StructWithRest(Schema.Struct({ description: Schema.String }), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['description'].includes(key)),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['@context', 'icons'].includes(key)),
      ),
    ),
  ),
})

export const getThumbnailsSatelliteAreaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ area: Schema.Literals(['a', 'e', 'g', 'h', 'p', 's', 'w']) }),
  ),
})

export const getStationsStationIdObservationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ stationId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([ObservationCollectionGeoJsonSchema, ObservationCollectionJsonLdSchema]),
  ),
})

export const getStationsStationIdObservationsLatestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ stationId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      require_qc: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([ObservationGeoJsonSchema, ObservationSchema])),
})

export const getStationsStationIdObservationsTimeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      stationId: Schema.String,
      time: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([ObservationGeoJsonSchema, ObservationSchema])),
})

export const getStationsStationIdTafsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ stationId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getStationsStationIdTafsDateTimeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ stationId: Schema.String, date: DateSchema, time: TimeSchema }),
  ),
})

export const getStationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      state: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(AreaCodeSchema)),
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
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(500))),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      ObservationStationCollectionGeoJsonSchema,
      ObservationStationCollectionJsonLdSchema,
    ]),
  ),
})

export const getStationsStationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ stationId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Union([ObservationStationGeoJsonSchema, ObservationStationJsonLdSchema]),
  ),
})

export const getOfficesOfficeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ officeId: NWSOfficeIdSchema })),
  response: Schema.toStandardSchemaV1(OfficeSchema),
})

export const getOfficesOfficeIdBriefingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ officeId: NWSOfficeIdSchema })),
  response: Schema.toStandardSchemaV1(NWSConnectDocumentMetadataSchema),
})

export const getOfficesOfficeIdBriefingDownloadLatestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ officeId: NWSOfficeIdSchema })),
})

export const getOfficesOfficeIdBriefingDownloadBriefingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ officeId: NWSOfficeIdSchema, briefingId: Schema.String }),
  ),
})

export const getOfficesOfficeIdHeadlinesHeadlineIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ officeId: NWSOfficeIdSchema, headlineId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(OfficeHeadlineSchema),
})

export const getOfficesOfficeIdHeadlinesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ officeId: NWSOfficeIdSchema })),
  response: Schema.toStandardSchemaV1(OfficeHeadlineCollectionSchema),
})

export const getOfficesOfficeIdWeatherstoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ officeId: NWSOfficeIdSchema })),
  response: Schema.toStandardSchemaV1(OfficeWeatherStoryCollectionSchema),
})

export const getOfficesOfficeIdWeatherstoriesDownloadImageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ officeId: NWSOfficeIdSchema, imageId: Schema.String }),
  ),
})

export const getPointsLatitudeLongitudeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      latitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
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
          Schema.isGreaterThanOrEqualTo(-90),
          Schema.isLessThanOrEqualTo(90),
          Schema.isMultipleOf(0.0001),
        ),
      longitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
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
          Schema.isGreaterThanOrEqualTo(-180),
          Schema.isLessThanOrEqualTo(180),
          Schema.isMultipleOf(0.0001),
        ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([PointGeoJsonSchema, PointJsonLdSchema])),
})

export const getPointsLatitudeLongitudeRadioHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      latitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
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
          Schema.isGreaterThanOrEqualTo(-90),
          Schema.isLessThanOrEqualTo(90),
          Schema.isMultipleOf(0.0001),
        ),
      longitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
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
          Schema.isGreaterThanOrEqualTo(-180),
          Schema.isLessThanOrEqualTo(180),
          Schema.isMultipleOf(0.0001),
        ),
    }),
  ),
})

export const getPointsLatitudeLongitudeStationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      latitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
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
          Schema.isGreaterThanOrEqualTo(-90),
          Schema.isLessThanOrEqualTo(90),
          Schema.isMultipleOf(0.0001),
        ),
      longitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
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
          Schema.isGreaterThanOrEqualTo(-180),
          Schema.isLessThanOrEqualTo(180),
          Schema.isMultipleOf(0.0001),
        ),
    }),
  ),
})

export const getRadarServersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ reportingHost: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getRadarServersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ reportingHost: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getRadarSpgdsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ published: Schema.optionalKey(ISO8601IntervalSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getRadarStationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      stationType: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-]+$/)))),
        ),
      ),
      reportingHost: Schema.optionalKey(Schema.String),
      host: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getRadarStationsStationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ stationId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      reportingHost: Schema.optionalKey(Schema.String),
      host: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getRadarStationsStationIdAlarmsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ stationId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getRadarQueuesHostHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ host: Schema.Literals(['rds', 'tds']) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            Schema.isLessThanOrEqualTo(50000),
          ),
      ),
      arrived: Schema.optionalKey(ISO8601IntervalSchema),
      created: Schema.optionalKey(ISO8601IntervalSchema),
      published: Schema.optionalKey(ISO8601IntervalSchema),
      station: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      feed: Schema.optionalKey(Schema.String),
      resolution: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getRadarProfilersStationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ stationId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      time: Schema.optionalKey(ISO8601IntervalSchema),
      interval: Schema.optionalKey(ISO8601DurationSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getRadioHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ cursor: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getRadioCallSignHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ callSign: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getRadioCallSignBroadcastHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ callSign: Schema.String })),
})

export const getProductsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      location: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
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
      office: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Z]{4}$/)))),
        ),
      ),
      wmoid: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Z]{4}\d{2}$/)))),
        ),
      ),
      type: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isPattern(/^\w{3}$/)))),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TextProductCollectionSchema),
})

export const getProductsLocationsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(TextProductLocationCollectionSchema),
})

export const getProductsTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(TextProductTypeCollectionSchema),
})

export const getProductsProductIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ productId: Schema.String })),
  response: Schema.toStandardSchemaV1(TextProductSchema),
})

export const getProductsTypesTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ typeId: Schema.String })),
  response: Schema.toStandardSchemaV1(TextProductCollectionSchema),
})

export const getProductsTypesTypeIdLocationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ typeId: Schema.String })),
  response: Schema.toStandardSchemaV1(TextProductLocationCollectionSchema),
})

export const getProductsLocationsLocationIdTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ locationId: Schema.String })),
  response: Schema.toStandardSchemaV1(TextProductTypeCollectionSchema),
})

export const getProductsTypesTypeIdLocationsLocationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ typeId: Schema.String, locationId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(TextProductCollectionSchema),
})

export const getProductsTypesTypeIdLocationsLocationIdLatestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ typeId: Schema.String, locationId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(TextProductSchema),
})

export const getZonesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(NWSZoneIDSchema)),
        ),
      ),
      area: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(AreaCodeSchema)),
        ),
      ),
      region: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(RegionCodeSchema)),
        ),
      ),
      type: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(NWSZoneTypeSchema)),
        ),
      ),
      point: Schema.optionalKey(PointStringSchema),
      include_geometry: Schema.optionalKey(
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
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      effective: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([ZoneCollectionGeoJsonSchema, ZoneCollectionJsonLdSchema]),
  ),
})

export const getZonesTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: NWSZoneTypeSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(NWSZoneIDSchema)),
        ),
      ),
      area: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(AreaCodeSchema)),
        ),
      ),
      region: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(RegionCodeSchema)),
        ),
      ),
      type: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(NWSZoneTypeSchema)),
        ),
      ),
      point: Schema.optionalKey(PointStringSchema),
      include_geometry: Schema.optionalKey(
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
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      effective: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([ZoneCollectionGeoJsonSchema, ZoneCollectionJsonLdSchema]),
  ),
})

export const getZonesTypeZoneIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ type: NWSZoneTypeSchema, zoneId: NWSZoneIDSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      effective: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([ZoneGeoJsonSchema, ZoneSchema])),
})

export const getZonesTypeZoneIdForecastHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String, zoneId: NWSZoneIDSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Union([ZoneForecastGeoJsonSchema, ZoneForecastSchema]),
  ),
})

export const getZonesTypeZoneIdRadioHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ type: Schema.Literal('county'), zoneId: NWSZoneIDSchema }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getZonesForecastZoneIdObservationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ zoneId: NWSZoneIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([ObservationCollectionGeoJsonSchema, ObservationCollectionJsonLdSchema]),
  ),
})

export const getZonesForecastZoneIdStationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ zoneId: NWSZoneIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(500))),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      ObservationStationCollectionGeoJsonSchema,
      ObservationStationCollectionJsonLdSchema,
    ]),
  ),
})
