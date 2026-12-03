import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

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

export const AlertIdSchema = Type.String({
  ref: 'AlertId',
  description: 'The identifier of the alert message.',
})

export type AlertId = Static<typeof AlertIdSchema>

export const NWSZoneIDSchema = Type.String({
  ref: 'NWSZoneID',
  pattern:
    '^(A[KLMNRSZ]|C[AOT]|D[CE]|F[LM]|G[AMU]|I[ADLN]|K[SY]|L[ACEHMOS]|M[ADEHINOPST]|N[CDEHJMVY]|O[HKR]|P[AHKMRSWZ]|S[CDL]|T[NX]|UT|V[AIT]|W[AIVY]|[HR]I)[CZ]\\d{3}$',
  description:
    'UGC identifier for a NWS forecast zone or county.\nThe first two letters will correspond to either a state code or marine area code (see #/components/schemas/StateTerritoryCode and #/components/schemas/MarineAreaCode for lists of valid letter combinations).\nThe third letter will be Z for public/fire zone or C for county.\n',
})

export type NWSZoneID = Static<typeof NWSZoneIDSchema>

export const AlertStatusSchema = Type.Union(
  [
    Type.Literal('Actual'),
    Type.Literal('Exercise'),
    Type.Literal('System'),
    Type.Literal('Test'),
    Type.Literal('Draft'),
  ],
  { ref: 'AlertStatus' },
)

export type AlertStatus = Static<typeof AlertStatusSchema>

export const AlertMessageTypeSchema = Type.Union(
  [
    Type.Literal('Alert'),
    Type.Literal('Update'),
    Type.Literal('Cancel'),
    Type.Literal('Ack'),
    Type.Literal('Error'),
  ],
  { ref: 'AlertMessageType' },
)

export type AlertMessageType = Static<typeof AlertMessageTypeSchema>

export const AlertSeveritySchema = Type.Union(
  [
    Type.Literal('Extreme'),
    Type.Literal('Severe'),
    Type.Literal('Moderate'),
    Type.Literal('Minor'),
    Type.Literal('Unknown'),
  ],
  { ref: 'AlertSeverity' },
)

export type AlertSeverity = Static<typeof AlertSeveritySchema>

export const AlertCertaintySchema = Type.Union(
  [
    Type.Literal('Observed'),
    Type.Literal('Likely'),
    Type.Literal('Possible'),
    Type.Literal('Unlikely'),
    Type.Literal('Unknown'),
  ],
  { ref: 'AlertCertainty' },
)

export type AlertCertainty = Static<typeof AlertCertaintySchema>

export const AlertUrgencySchema = Type.Union(
  [
    Type.Literal('Immediate'),
    Type.Literal('Expected'),
    Type.Literal('Future'),
    Type.Literal('Past'),
    Type.Literal('Unknown'),
  ],
  { ref: 'AlertUrgency' },
)

export type AlertUrgency = Static<typeof AlertUrgencySchema>

export const AlertSchema = Type.Object(
  {
    id: Type.Optional(AlertIdSchema),
    areaDesc: Type.Optional(
      Type.String({ description: 'A textual description of the area affected by the alert.' }),
    ),
    geocode: Type.Optional(
      Type.Object(
        {
          UGC: Type.Optional(
            Type.Array(NWSZoneIDSchema, {
              description: 'A list of NWS public zone or county identifiers.',
            }),
          ),
          SAME: Type.Optional(
            Type.Array(Type.String({ pattern: '^\\d{6}$' }), {
              description:
                'A list of SAME (Specific Area Message Encoding) codes for affected counties.',
            }),
          ),
        },
        { description: 'Lists of codes for NWS public zones and counties affected by the alert.' },
      ),
    ),
    affectedZones: Type.Optional(
      Type.Array(Type.String({ format: 'uri' }), {
        description:
          'An array of API links for zones affected by the alert. This is an API-specific extension field and is not part of the CAP specification.\n',
      }),
    ),
    references: Type.Optional(
      Type.Array(
        Type.Object({
          '@id': Type.Optional(
            Type.String({ format: 'uri', description: 'An API link to the prior alert.' }),
          ),
          identifier: Type.Optional(AlertIdSchema),
          sender: Type.Optional(Type.String({ description: 'The sender of the prior alert.' })),
          sent: Type.Optional(
            Type.String({ format: 'date-time', description: 'The time the prior alert was sent.' }),
          ),
        }),
        { description: 'A list of prior alerts that this alert updates or replaces.' },
      ),
    ),
    sent: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time of the origination of the alert message.',
      }),
    ),
    effective: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The effective time of the information of the alert message.',
      }),
    ),
    onset: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The expected time of the beginning of the subject event of the alert message.',
        }),
        Type.Null(),
      ]),
    ),
    expires: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The expiry time of the information of the alert message.',
      }),
    ),
    ends: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The expected end time of the subject event of the alert message.',
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(AlertStatusSchema),
    messageType: Type.Optional(AlertMessageTypeSchema),
    category: Type.Optional(
      Type.Union(
        [
          Type.Literal('Met'),
          Type.Literal('Geo'),
          Type.Literal('Safety'),
          Type.Literal('Security'),
          Type.Literal('Rescue'),
          Type.Literal('Fire'),
          Type.Literal('Health'),
          Type.Literal('Env'),
          Type.Literal('Transport'),
          Type.Literal('Infra'),
          Type.Literal('CBRNE'),
          Type.Literal('Other'),
        ],
        {
          description: 'The code denoting the category of the subject event of the alert message.',
        },
      ),
    ),
    severity: Type.Optional(AlertSeveritySchema),
    certainty: Type.Optional(AlertCertaintySchema),
    urgency: Type.Optional(AlertUrgencySchema),
    event: Type.Optional(
      Type.String({
        description: 'The text denoting the type of the subject event of the alert message.',
      }),
    ),
    sender: Type.Optional(Type.String({ description: 'Email address of the NWS webmaster.' })),
    senderName: Type.Optional(
      Type.String({ description: 'The text naming the originator of the alert message.' }),
    ),
    headline: Type.Optional(
      Type.Union([
        Type.String({ description: 'The text headline of the alert message.' }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.String({ description: 'The text describing the subject event of the alert message.' }),
    ),
    instruction: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The text describing the recommended action to be taken by recipients of the alert message.\n',
        }),
        Type.Null(),
      ]),
    ),
    note: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The text note accompanying the alert message. Per CAP spec, this should accompany alerts with a status of "Test".\n',
        }),
        Type.Null(),
      ]),
    ),
    response: Type.Optional(
      Type.Union(
        [
          Type.Literal('Shelter'),
          Type.Literal('Evacuate'),
          Type.Literal('Prepare'),
          Type.Literal('Execute'),
          Type.Literal('Avoid'),
          Type.Literal('Monitor'),
          Type.Literal('Assess'),
          Type.Literal('AllClear'),
          Type.Literal('None'),
        ],
        {
          description:
            'The code denoting the type of action recommended for the target audience.\nThis corresponds to responseType in the CAP specification.\n',
        },
      ),
    ),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.Any()), {
        description:
          'System-specific additional parameters associated with the alert message.\nThe keys in this object correspond to parameter definitions in the NWS CAP specification.\n',
      }),
    ),
    scope: Type.Optional(
      Type.Union([Type.Literal('Public'), Type.Literal('Restricted'), Type.Literal('Private')], {
        description: 'The code denoting the intended distribution of the alert message.',
      }),
    ),
    code: Type.Optional(
      Type.String({ description: 'The code denoting the special handling of the alert message.' }),
    ),
    language: Type.Optional(
      Type.String({
        description: 'The code denoting the language of the info sub-element of the alert message.',
      }),
    ),
    web: Type.Optional(
      Type.String({
        description:
          'The identifier of the hyperlink associating additional information within the alert message.',
      }),
    ),
    eventCode: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.Any()), {
        description:
          'System-specific code identifiying the event type of the alert message The keys in this object correspond to eventCode definitions in the NWS CAP specification.\n',
      }),
    ),
  },
  {
    ref: 'Alert',
    description:
      'An object representing a public alert message.\nUnless otherwise noted, the fields in this object correspond to the National Weather Service CAP v1.2 specification, which extends the OASIS Common Alerting Protocol (CAP) v1.2 specification and USA Integrated Public Alert and Warning System (IPAWS) Profile v1.0. Refer to this documentation for more complete information.\nhttp://docs.oasis-open.org/emergency/cap/v1.2/CAP-v1.2-os.html http://docs.oasis-open.org/emergency/cap/v1.2/ipaws-profile/v1.0/cs01/cap-v1.2-ipaws-profile-cs01.html https://vlab.noaa.gov/web/nws-common-alerting-protocol/cap-documentation\n',
  },
)

export type Alert = Static<typeof AlertSchema>

export const ActiveAlertCollectionSchema = Type.Object(
  {
    title: Type.Optional(Type.String({ description: 'A title describing the alert collection' })),
    updated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The last time a change occurred to this collection',
      }),
    ),
  },
  { ref: 'ActiveAlertCollection' },
)

export type ActiveAlertCollection = Static<typeof ActiveAlertCollectionSchema>

export const PaginationInfoSchema = Type.Object(
  { next: Type.String({ format: 'uri', description: 'A link to the next page of records' }) },
  {
    ref: 'PaginationInfo',
    additionalProperties: false,
    description: 'Links for retrieving more data from paged data sets',
  },
)

export type PaginationInfo = Static<typeof PaginationInfoSchema>

export const AlertCollectionSchema = Type.Object(
  {
    title: Type.Optional(Type.String({ description: 'A title describing the alert collection' })),
    updated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The last time a change occurred to this collection',
      }),
    ),
    pagination: Type.Optional(PaginationInfoSchema),
  },
  { ref: 'AlertCollection' },
)

export type AlertCollection = Static<typeof AlertCollectionSchema>

export const JsonLdContextSchema = Type.Union([Type.Array(Type.Any()), Type.Object({})], {
  ref: 'JsonLdContext',
})

export type JsonLdContext = Static<typeof JsonLdContextSchema>

export const GeoJsonCoordinateSchema = Type.Array(Type.Number(), {
  ref: 'GeoJsonCoordinate',
  minItems: 2,
  description:
    'A GeoJSON coordinate. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
})

export type GeoJsonCoordinate = Static<typeof GeoJsonCoordinateSchema>

export const GeoJsonBoundingBoxSchema = Type.Array(Type.Number(), {
  ref: 'GeoJsonBoundingBox',
  minItems: 4,
  description:
    'A GeoJSON bounding box. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
})

export type GeoJsonBoundingBox = Static<typeof GeoJsonBoundingBoxSchema>

export const GeoJsonLineStringSchema = Type.Array(GeoJsonCoordinateSchema, {
  ref: 'GeoJsonLineString',
  minItems: 2,
  description:
    'A GeoJSON line string. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
})

export type GeoJsonLineString = Static<typeof GeoJsonLineStringSchema>

export const GeoJsonPolygonSchema = Type.Array(
  Type.Array(GeoJsonCoordinateSchema, { minItems: 4 }),
  {
    ref: 'GeoJsonPolygon',
    description:
      'A GeoJSON polygon. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
  },
)

export type GeoJsonPolygon = Static<typeof GeoJsonPolygonSchema>

export const GeoJsonGeometrySchema = Type.Union(
  [
    Type.Object({
      type: Type.Literal('Point'),
      coordinates: GeoJsonCoordinateSchema,
      bbox: Type.Optional(GeoJsonBoundingBoxSchema),
    }),
    Type.Object({
      type: Type.Literal('LineString'),
      coordinates: GeoJsonLineStringSchema,
      bbox: Type.Optional(GeoJsonBoundingBoxSchema),
    }),
    Type.Object({
      type: Type.Literal('Polygon'),
      coordinates: GeoJsonPolygonSchema,
      bbox: Type.Optional(GeoJsonBoundingBoxSchema),
    }),
    Type.Object({
      type: Type.Literal('MultiPoint'),
      coordinates: Type.Array(GeoJsonCoordinateSchema),
      bbox: Type.Optional(GeoJsonBoundingBoxSchema),
    }),
    Type.Object({
      type: Type.Literal('MultiLineString'),
      coordinates: Type.Array(GeoJsonLineStringSchema),
      bbox: Type.Optional(GeoJsonBoundingBoxSchema),
    }),
    Type.Object({
      type: Type.Literal('MultiPolygon'),
      coordinates: Type.Array(GeoJsonPolygonSchema),
      bbox: Type.Optional(GeoJsonBoundingBoxSchema),
    }),
    Type.Null(),
  ],
  {
    ref: 'GeoJsonGeometry',
    description:
      'A GeoJSON geometry object. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
  },
)

export type GeoJsonGeometry = Static<typeof GeoJsonGeometrySchema>

export const GeoJsonFeatureSchema = Type.Object(
  {
    '@context': Type.Optional(JsonLdContextSchema),
    id: Type.Optional(Type.String({ format: 'uri' })),
    type: Type.Literal('Feature'),
    geometry: GeoJsonGeometrySchema,
    properties: Type.Object({}),
  },
  {
    ref: 'GeoJsonFeature',
    additionalProperties: false,
    description:
      'A GeoJSON feature. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
  },
)

export type GeoJsonFeature = Static<typeof GeoJsonFeatureSchema>

export const GeoJsonFeatureCollectionSchema = Type.Object(
  {
    '@context': Type.Optional(JsonLdContextSchema),
    type: Type.Literal('FeatureCollection'),
    features: Type.Array(GeoJsonFeatureSchema),
  },
  {
    ref: 'GeoJsonFeatureCollection',
    description:
      'A GeoJSON feature collection. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
  },
)

export type GeoJsonFeatureCollection = Static<typeof GeoJsonFeatureCollectionSchema>

export const ActiveAlertCollectionGeoJsonSchema = Type.Intersect(
  [
    GeoJsonFeatureCollectionSchema,
    Type.Object({
      features: Type.Optional(Type.Array(Type.Object({ properties: Type.Optional(AlertSchema) }))),
    }),
    ActiveAlertCollectionSchema,
  ],
  { ref: 'ActiveAlertCollectionGeoJson' },
)

export type ActiveAlertCollectionGeoJson = Static<typeof ActiveAlertCollectionGeoJsonSchema>

export const AlertCollectionGeoJsonSchema = Type.Intersect(
  [
    GeoJsonFeatureCollectionSchema,
    Type.Object({
      features: Type.Optional(Type.Array(Type.Object({ properties: Type.Optional(AlertSchema) }))),
    }),
    AlertCollectionSchema,
  ],
  { ref: 'AlertCollectionGeoJson' },
)

export type AlertCollectionGeoJson = Static<typeof AlertCollectionGeoJsonSchema>

export const ActiveAlertCollectionJsonLdSchema = Type.Intersect(
  [
    ActiveAlertCollectionSchema,
    Type.Object({
      '@context': Type.Optional(JsonLdContextSchema),
      '@graph': Type.Optional(Type.Array(AlertSchema)),
    }),
  ],
  { ref: 'ActiveAlertCollectionJsonLd' },
)

export type ActiveAlertCollectionJsonLd = Static<typeof ActiveAlertCollectionJsonLdSchema>

export const AlertCollectionJsonLdSchema = Type.Intersect(
  [
    AlertCollectionSchema,
    Type.Object({
      '@context': Type.Optional(JsonLdContextSchema),
      '@graph': Type.Optional(Type.Array(AlertSchema)),
    }),
  ],
  { ref: 'AlertCollectionJsonLd' },
)

export type AlertCollectionJsonLd = Static<typeof AlertCollectionJsonLdSchema>

export const AlertCapSchema = Type.Object({}, { ref: 'AlertCap' })

export type AlertCap = Static<typeof AlertCapSchema>

export const AlertGeoJsonSchema = Type.Intersect(
  [GeoJsonFeatureSchema, Type.Object({ properties: Type.Optional(AlertSchema) })],
  { ref: 'AlertGeoJson' },
)

export type AlertGeoJson = Static<typeof AlertGeoJsonSchema>

export const AlertJsonLdSchema = Type.Object(
  { '@graph': Type.Optional(Type.Array(AlertSchema)) },
  { ref: 'AlertJsonLd' },
)

export type AlertJsonLd = Static<typeof AlertJsonLdSchema>

export const AlertXMLParameterSchema = Type.Object(
  { valueName: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
  { ref: 'AlertXMLParameter' },
)

export type AlertXMLParameter = Static<typeof AlertXMLParameterSchema>

export const AlertAtomEntrySchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    updated: Type.Optional(Type.String()),
    published: Type.Optional(Type.String()),
    author: Type.Optional(Type.Object({ name: Type.Optional(Type.String()) })),
    summary: Type.Optional(Type.String()),
    event: Type.Optional(Type.String()),
    sent: Type.Optional(Type.String()),
    effective: Type.Optional(Type.String()),
    expires: Type.Optional(Type.String()),
    status: Type.Optional(Type.String()),
    msgType: Type.Optional(Type.String()),
    category: Type.Optional(Type.String()),
    urgency: Type.Optional(Type.String()),
    severity: Type.Optional(Type.String()),
    certainty: Type.Optional(Type.String()),
    areaDesc: Type.Optional(Type.String()),
    polygon: Type.Optional(Type.String()),
    geocode: Type.Optional(Type.Array(AlertXMLParameterSchema)),
    parameter: Type.Optional(Type.Array(AlertXMLParameterSchema)),
  },
  { ref: 'AlertAtomEntry', description: 'An alert entry in an Atom feed' },
)

export type AlertAtomEntry = Static<typeof AlertAtomEntrySchema>

export const AlertAtomFeedSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    generator: Type.Optional(Type.String()),
    updated: Type.Optional(Type.String()),
    author: Type.Optional(Type.Object({ name: Type.Optional(Type.String()) })),
    title: Type.Optional(Type.String()),
    entry: Type.Optional(Type.Array(AlertAtomEntrySchema)),
  },
  { ref: 'AlertAtomFeed', description: 'An alert feed in Atom format' },
)

export type AlertAtomFeed = Static<typeof AlertAtomFeedSchema>

export const StateTerritoryCodeSchema = Type.Union(
  [
    Type.Literal('AL'),
    Type.Literal('AK'),
    Type.Literal('AS'),
    Type.Literal('AR'),
    Type.Literal('AZ'),
    Type.Literal('CA'),
    Type.Literal('CO'),
    Type.Literal('CT'),
    Type.Literal('DE'),
    Type.Literal('DC'),
    Type.Literal('FL'),
    Type.Literal('GA'),
    Type.Literal('GU'),
    Type.Literal('HI'),
    Type.Literal('ID'),
    Type.Literal('IL'),
    Type.Literal('IN'),
    Type.Literal('IA'),
    Type.Literal('KS'),
    Type.Literal('KY'),
    Type.Literal('LA'),
    Type.Literal('ME'),
    Type.Literal('MD'),
    Type.Literal('MA'),
    Type.Literal('MI'),
    Type.Literal('MN'),
    Type.Literal('MS'),
    Type.Literal('MO'),
    Type.Literal('MT'),
    Type.Literal('NE'),
    Type.Literal('NV'),
    Type.Literal('NH'),
    Type.Literal('NJ'),
    Type.Literal('NM'),
    Type.Literal('NY'),
    Type.Literal('NC'),
    Type.Literal('ND'),
    Type.Literal('OH'),
    Type.Literal('OK'),
    Type.Literal('OR'),
    Type.Literal('PA'),
    Type.Literal('PR'),
    Type.Literal('RI'),
    Type.Literal('SC'),
    Type.Literal('SD'),
    Type.Literal('TN'),
    Type.Literal('TX'),
    Type.Literal('UT'),
    Type.Literal('VT'),
    Type.Literal('VI'),
    Type.Literal('VA'),
    Type.Literal('WA'),
    Type.Literal('WV'),
    Type.Literal('WI'),
    Type.Literal('WY'),
    Type.Literal('MP'),
    Type.Literal('PW'),
    Type.Literal('FM'),
    Type.Literal('MH'),
  ],
  { ref: 'StateTerritoryCode' },
)

export type StateTerritoryCode = Static<typeof StateTerritoryCodeSchema>

export const MarineAreaCodeSchema = Type.Union(
  [
    Type.Literal('AM'),
    Type.Literal('AN'),
    Type.Literal('GM'),
    Type.Literal('LC'),
    Type.Literal('LE'),
    Type.Literal('LH'),
    Type.Literal('LM'),
    Type.Literal('LO'),
    Type.Literal('LS'),
    Type.Literal('PH'),
    Type.Literal('PK'),
    Type.Literal('PM'),
    Type.Literal('PS'),
    Type.Literal('PZ'),
    Type.Literal('SL'),
  ],
  {
    ref: 'MarineAreaCode',
    description:
      'Marine area code as defined in NWS Directive 10-302:\n* AM: Western North Atlantic Ocean and along U.S. East Coast south of Currituck Beach Light NC following the coastline into Gulf of Mexico to Ocean Reef FL including the Caribbean\n* AN: Western North Atlantic Ocean and along U.S. East Coast from Canadian border south to Currituck Beach Light NC\n* GM: Gulf of Mexico and along the U.S. Gulf Coast from the Mexican border to Ocean Reef FL\n* LC: Lake St. Clair\n* LE: Lake Erie\n* LH: Lake Huron\n* LM: Lake Michigan\n* LO: Lake Ontario\n* LS: Lake Superior\n* PH: Central Pacific Ocean including Hawaiian waters\n* PK: North Pacific Ocean near Alaska and along Alaska coastline including the Bering Sea and the Gulf of Alaska\n* PM: Western Pacific Ocean including Mariana Island waters\n* PS: South Central Pacific Ocean including American Samoa waters\n* PZ: Eastern North Pacific Ocean and along U.S. West Coast from Canadian border to Mexican border\n* SL: St. Lawrence River above St. Regis\n',
  },
)

export type MarineAreaCode = Static<typeof MarineAreaCodeSchema>

export const AreaCodeSchema = Type.Union([StateTerritoryCodeSchema, MarineAreaCodeSchema], {
  ref: 'AreaCode',
  description: 'State/territory codes and marine area codes',
})

export type AreaCode = Static<typeof AreaCodeSchema>

export const AstronomicalDataSchema = Type.Object(
  {
    sunrise: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            "The timestamp of sunrise, defined as when the sun angle is 90°35' from vertical.\n",
        }),
        Type.Null(),
      ]),
    ),
    sunset: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            "The timestamp of sunset, defined as when the sun angle is 90°35' from vertical.\n",
        }),
        Type.Null(),
      ]),
    ),
    transit: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The timestamp when the sun reaches its zenith.\n',
        }),
        Type.Null(),
      ]),
    ),
    civilTwilightBegin: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The timestamp of the onset of civil twilight, defined as when the sun angle is 96° from vertical. This is the beginning of civil dawn and lasts until sunrise.\n',
        }),
        Type.Null(),
      ]),
    ),
    civilTwilightEnd: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The timestamp of the end of civil twilight, defined as when the sun angle is 96° from vertical. This is the end of civil dusk, which begins at sunset.\n',
        }),
        Type.Null(),
      ]),
    ),
    nauticalTwilightBegin: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The timestamp of the onset of nautical twilight, defined as when the sun angle is 102° from vertical. This is the beginning of nautical dawn and lasts until the civil dawn.\n',
        }),
        Type.Null(),
      ]),
    ),
    nauticalTwilightEnd: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The timestamp of the end of nautical twilight, defined as when the sun angle is 102° from vertical. This is the end of nautical dusk, which begins at the end of civil twilight.\n',
        }),
        Type.Null(),
      ]),
    ),
    astronomicalTwilightBegin: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The timestamp of the onset of astronomical twilight, defined as when the sun angle is 108° from vertical. This is the beginning of astronomical dawn and lasts until the nautical dawn.\n',
        }),
        Type.Null(),
      ]),
    ),
    astronomicalTwilightEnd: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The timestamp of the end of astronomical twilight, defined as when the sun angle is 108° from vertical. This is the end of astronomical dusk, which begins at the end of nautical twilight.\n',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'AstronomicalData',
    description:
      'An object representing sunrise, sunset, and twilight information for a location.\n',
  },
)

export type AstronomicalData = Static<typeof AstronomicalDataSchema>

export const ATSUIdentifierSchema = Type.String({
  ref: 'ATSUIdentifier',
  pattern: '^[A-Z]{3,4}$',
  description: 'ATSU Identifier',
})

export type ATSUIdentifier = Static<typeof ATSUIdentifierSchema>

export const BinaryFileSchema = Type.String({ ref: 'BinaryFile' })

export type BinaryFile = Static<typeof BinaryFileSchema>

export const NWSCenterWeatherServiceUnitIdSchema = Type.Union(
  [
    Type.Literal('ZAB'),
    Type.Literal('ZAN'),
    Type.Literal('ZAU'),
    Type.Literal('ZBW'),
    Type.Literal('ZDC'),
    Type.Literal('ZDV'),
    Type.Literal('ZFA'),
    Type.Literal('ZFW'),
    Type.Literal('ZHU'),
    Type.Literal('ZID'),
    Type.Literal('ZJX'),
    Type.Literal('ZKC'),
    Type.Literal('ZLA'),
    Type.Literal('ZLC'),
    Type.Literal('ZMA'),
    Type.Literal('ZME'),
    Type.Literal('ZMP'),
    Type.Literal('ZNY'),
    Type.Literal('ZOA'),
    Type.Literal('ZOB'),
    Type.Literal('ZSE'),
    Type.Literal('ZTL'),
  ],
  {
    ref: 'NWSCenterWeatherServiceUnitId',
    description: 'Three-letter identifier for a Center Weather Service Unit (CWSU).',
  },
)

export type NWSCenterWeatherServiceUnitId = Static<typeof NWSCenterWeatherServiceUnitIdSchema>

export const CenterWeatherAdvisorySchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    issueTime: Type.Optional(Type.String({ format: 'date-time' })),
    cwsu: Type.Optional(NWSCenterWeatherServiceUnitIdSchema),
    sequence: Type.Optional(Type.Integer({ minimum: 101 })),
    start: Type.Optional(Type.String({ format: 'date-time' })),
    end: Type.Optional(Type.String({ format: 'date-time' })),
    observedProperty: Type.Optional(Type.String()),
    text: Type.Optional(Type.String()),
  },
  { ref: 'CenterWeatherAdvisory', additionalProperties: false },
)

export type CenterWeatherAdvisory = Static<typeof CenterWeatherAdvisorySchema>

export const CenterWeatherAdvisoryCollectionGeoJsonSchema = Type.Intersect(
  [
    GeoJsonFeatureCollectionSchema,
    Type.Object({
      features: Type.Optional(
        Type.Array(Type.Object({ properties: Type.Optional(CenterWeatherAdvisorySchema) })),
      ),
    }),
  ],
  { ref: 'CenterWeatherAdvisoryCollectionGeoJson' },
)

export type CenterWeatherAdvisoryCollectionGeoJson = Static<
  typeof CenterWeatherAdvisoryCollectionGeoJsonSchema
>

export const CenterWeatherAdvisoryGeoJsonSchema = Type.Intersect(
  [GeoJsonFeatureSchema, Type.Object({ properties: Type.Optional(CenterWeatherAdvisorySchema) })],
  { ref: 'CenterWeatherAdvisoryGeoJson' },
)

export type CenterWeatherAdvisoryGeoJson = Static<typeof CenterWeatherAdvisoryGeoJsonSchema>

export const OfficeSchema = Type.Object(
  {
    '@context': Type.Optional(JsonLdContextSchema),
    '@type': Type.Optional(Type.Literal('GovernmentOrganization')),
    '@id': Type.Optional(Type.String({ format: 'uri' })),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    address: Type.Optional(
      Type.Object(
        {
          '@type': Type.Optional(Type.Literal('PostalAddress')),
          streetAddress: Type.Optional(Type.String()),
          addressLocality: Type.Optional(Type.String()),
          addressRegion: Type.Optional(Type.String()),
          postalCode: Type.Optional(Type.String()),
        },
        { additionalProperties: false },
      ),
    ),
    telephone: Type.Optional(Type.String()),
    faxNumber: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    sameAs: Type.Optional(Type.String({ format: 'uri' })),
    nwsRegion: Type.Optional(Type.String()),
    parentOrganization: Type.Optional(Type.String({ format: 'uri' })),
    responsibleCounties: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
    responsibleForecastZones: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
    responsibleFireZones: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
    approvedObservationStations: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
  },
  { ref: 'Office', additionalProperties: false },
)

export type Office = Static<typeof OfficeSchema>

export const CenterWeatherServiceUnitJsonLdSchema = OfficeSchema

export type CenterWeatherServiceUnitJsonLd = Static<typeof CenterWeatherServiceUnitJsonLdSchema>

export const DateSchema = Type.String({
  ref: 'Date',
  format: 'date',
  description: 'Date (in YYYY-MM-DD format).',
})

export type Date = Static<typeof DateSchema>

export const GeometryStringSchema = Type.Union([
  Type.String({
    ref: 'GeometryString',
    description: 'A geometry represented in Well-Known Text (WKT) format.',
  }),
  Type.Null(),
])

export type GeometryString = Static<typeof GeometryStringSchema>

export const ISO8601IntervalSchema = Type.Union(
  [
    Type.String({
      pattern:
        '^(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(Z|[+-]\\d{2}:?\\d{2}?)|NOW)\\/(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(Z|[+-]\\d{2}:?\\d{2}?)|NOW)$',
      examples: ['2007-03-01T13:00:00Z/2008-05-11T15:30:00Z'],
    }),
    Type.String({
      pattern:
        '^(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(Z|[+-]\\d{2}:?\\d{2}?)|NOW)\\/P(\\d+Y)?(\\d+M)?(\\d+D)?(T(\\d+H)?(\\d+M)?(\\d+S)?)?$',
      examples: ['2007-03-01T13:00:00Z/P1Y2M10DT2H30M'],
    }),
    Type.String({
      pattern:
        '^P(\\d+Y)?(\\d+M)?(\\d+D)?(T(\\d+H)?(\\d+M)?(\\d+S)?)?\\/(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(Z|[+-]\\d{2}:?\\d{2}?)|NOW)$',
      examples: ['P1Y2M10DT2H30M/2008-05-11T15:30:00Z'],
    }),
  ],
  {
    ref: 'ISO8601Interval',
    description:
      'A time interval in ISO 8601 format. This can be one of:\n\n    1. Start and end time\n    2. Start time and duration\n    3. Duration and end time\nThe string "NOW" can also be used in place of a start/end time.\n',
  },
)

export type ISO8601Interval = Static<typeof ISO8601IntervalSchema>

export const UnitOfMeasureSchema = Type.String({
  ref: 'UnitOfMeasure',
  pattern: '^((wmo|uc|wmoUnit|nwsUnit):)?.*$',
  description:
    'A string denoting a unit of measure, expressed in the format "{unit}" or "{namespace}:{unit}".\nUnits with the namespace "wmo" or "wmoUnit" are defined in the World Meteorological Organization Codes Registry at http://codes.wmo.int/common/unit and should be canonically resolvable to http://codes.wmo.int/common/unit/{unit}.\nUnits with the namespace "nwsUnit" are currently custom and do not align to any standard.\nUnits with no namespace or the namespace "uc" are compliant with the Unified Code for Units of Measure syntax defined at https://unitsofmeasure.org/. This also aligns with recent versions of the Geographic Markup Language (GML) standard, the IWXXM standard, and OGC Observations and Measurements v2.0 (ISO/DIS 19156).\nNamespaced units are considered deprecated. We will be aligning API to use the same standards as GML/IWXXM in the future.\n',
})

export type UnitOfMeasure = Static<typeof UnitOfMeasureSchema>

export const QuantitativeValueSchema = Type.Object(
  {
    value: Type.Optional(
      Type.Union([Type.Number({ description: 'A measured value' }), Type.Null()]),
    ),
    maxValue: Type.Optional(
      Type.Number({ description: 'The maximum value of a range of measured values' }),
    ),
    minValue: Type.Optional(
      Type.Number({ description: 'The minimum value of a range of measured values' }),
    ),
    unitCode: Type.Optional(UnitOfMeasureSchema),
    qualityControl: Type.Optional(
      Type.Union(
        [
          Type.Literal('Z'),
          Type.Literal('C'),
          Type.Literal('S'),
          Type.Literal('V'),
          Type.Literal('X'),
          Type.Literal('Q'),
          Type.Literal('G'),
          Type.Literal('B'),
          Type.Literal('T'),
        ],
        {
          description:
            'For values in observation records, the quality control flag from the MADIS system. The definitions of these flags can be found at https://madis.ncep.noaa.gov/madis_sfc_qc_notes.shtml\n',
        },
      ),
    ),
  },
  {
    ref: 'QuantitativeValue',
    additionalProperties: false,
    description:
      'A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue\n',
  },
)

export type QuantitativeValue = Static<typeof QuantitativeValueSchema>

export const GridpointQuantitativeValueLayerSchema = Type.Object(
  {
    uom: Type.Optional(UnitOfMeasureSchema),
    values: Type.Array(
      Type.Object(
        { validTime: ISO8601IntervalSchema, value: Type.Union([Type.Number(), Type.Null()]) },
        { additionalProperties: false },
      ),
    ),
  },
  {
    ref: 'GridpointQuantitativeValueLayer',
    description:
      'A gridpoint layer consisting of quantitative values (numeric values with associated units of measure).\n',
  },
)

export type GridpointQuantitativeValueLayer = Static<typeof GridpointQuantitativeValueLayerSchema>

export const GridpointSchema = Type.Object(
  {
    '@context': Type.Optional(JsonLdContextSchema),
    geometry: Type.Optional(GeometryStringSchema),
    '@id': Type.Optional(Type.String({ format: 'uri' })),
    '@type': Type.Optional(Type.Literal('wx:Gridpoint')),
    updateTime: Type.Optional(Type.String({ format: 'date-time' })),
    validTimes: Type.Optional(ISO8601IntervalSchema),
    elevation: Type.Optional(QuantitativeValueSchema),
    forecastOffice: Type.Optional(Type.String({ format: 'uri' })),
    gridId: Type.Optional(Type.String()),
    gridX: Type.Optional(Type.Integer({ minimum: 0 })),
    gridY: Type.Optional(Type.Integer({ minimum: 0 })),
    weather: Type.Optional(
      Type.Object({
        values: Type.Array(
          Type.Object(
            {
              validTime: ISO8601IntervalSchema,
              value: Type.Array(
                Type.Object(
                  {
                    coverage: Type.Union([
                      Type.Union([
                        Type.Literal('areas'),
                        Type.Literal('brief'),
                        Type.Literal('chance'),
                        Type.Literal('definite'),
                        Type.Literal('few'),
                        Type.Literal('frequent'),
                        Type.Literal('intermittent'),
                        Type.Literal('isolated'),
                        Type.Literal('likely'),
                        Type.Literal('numerous'),
                        Type.Literal('occasional'),
                        Type.Literal('patchy'),
                        Type.Literal('periods'),
                        Type.Literal('scattered'),
                        Type.Literal('slight_chance'),
                        Type.Literal('widespread'),
                      ]),
                      Type.Null(),
                    ]),
                    weather: Type.Union([
                      Type.Union([
                        Type.Literal('blowing_dust'),
                        Type.Literal('blowing_sand'),
                        Type.Literal('blowing_snow'),
                        Type.Literal('drizzle'),
                        Type.Literal('fog'),
                        Type.Literal('freezing_fog'),
                        Type.Literal('freezing_drizzle'),
                        Type.Literal('freezing_rain'),
                        Type.Literal('freezing_spray'),
                        Type.Literal('frost'),
                        Type.Literal('hail'),
                        Type.Literal('haze'),
                        Type.Literal('ice_crystals'),
                        Type.Literal('ice_fog'),
                        Type.Literal('rain'),
                        Type.Literal('rain_showers'),
                        Type.Literal('sleet'),
                        Type.Literal('smoke'),
                        Type.Literal('snow'),
                        Type.Literal('snow_showers'),
                        Type.Literal('thunderstorms'),
                        Type.Literal('volcanic_ash'),
                        Type.Literal('water_spouts'),
                      ]),
                      Type.Null(),
                    ]),
                    intensity: Type.Union([
                      Type.Union([
                        Type.Literal('very_light'),
                        Type.Literal('light'),
                        Type.Literal('moderate'),
                        Type.Literal('heavy'),
                      ]),
                      Type.Null(),
                    ]),
                    visibility: QuantitativeValueSchema,
                    attributes: Type.Array(
                      Type.Union([
                        Type.Literal('damaging_wind'),
                        Type.Literal('dry_thunderstorms'),
                        Type.Literal('flooding'),
                        Type.Literal('gusty_wind'),
                        Type.Literal('heavy_rain'),
                        Type.Literal('large_hail'),
                        Type.Literal('small_hail'),
                        Type.Literal('tornadoes'),
                      ]),
                    ),
                  },
                  {
                    additionalProperties: false,
                    description: 'A value object representing expected weather phenomena.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
      }),
    ),
    hazards: Type.Optional(
      Type.Object({
        values: Type.Array(
          Type.Object(
            {
              validTime: ISO8601IntervalSchema,
              value: Type.Array(
                Type.Object(
                  {
                    phenomenon: Type.String({
                      pattern: '^\\w{2}$',
                      description:
                        'Hazard code. This value will correspond to a P-VTEC phenomenon code as defined in NWS Directive 10-1703.\n',
                    }),
                    significance: Type.String({
                      pattern: '^\\w$',
                      description:
                        'Significance code. This value will correspond to a P-VTEC significance code as defined in NWS Directive 10-1703.\nThis will most frequently be "A" for a watch or "Y" for an advisory.\n',
                    }),
                    event_number: Type.Union([
                      Type.Integer({
                        description:
                          'Event number. If this hazard refers to a national or regional center product (such as a Storm Prediction Center convective watch), this value will be the sequence number of that product.\n',
                      }),
                      Type.Null(),
                    ]),
                  },
                  { description: 'A value object representing an expected hazard.' },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
      }),
    ),
  },
  {
    ref: 'Gridpoint',
    additionalProperties: GridpointQuantitativeValueLayerSchema,
    description:
      'Raw forecast data for a 2.5km grid square.\nThis is a list of all potential data layers that may appear. Some layers may not be present in all areas.\n* temperature\n* dewpoint\n* maxTemperature\n* minTemperature\n* relativeHumidity\n* apparentTemperature\n* heatIndex\n* windChill\n* wetBulbGlobeTemperature\n* skyCover\n* windDirection\n* windSpeed\n* windGust\n* weather\n* hazards: Watch and advisory products in effect\n* heatRisk\n* probabilityOfPrecipitation\n* quantitativePrecipitation\n* iceAccumulation\n* snowfallAmount\n* snowLevel\n* ceilingHeight\n* visibility\n* transportWindSpeed\n* transportWindDirection\n* mixingHeight\n* hainesIndex\n* lightningActivityLevel\n* twentyFootWindSpeed\n* twentyFootWindDirection\n* waveHeight\n* wavePeriod\n* waveDirection\n* primarySwellHeight\n* primarySwellDirection\n* secondarySwellHeight\n* secondarySwellDirection\n* wavePeriod2\n* windWaveHeight\n* dispersionIndex\n* pressure: Barometric pressure\n* probabilityOfTropicalStormWinds\n* probabilityOfHurricaneWinds\n* potentialOf15mphWinds\n* potentialOf25mphWinds\n* potentialOf35mphWinds\n* potentialOf45mphWinds\n* potentialOf20mphWindGusts\n* potentialOf30mphWindGusts\n* potentialOf40mphWindGusts\n* potentialOf50mphWindGusts\n* potentialOf60mphWindGusts\n* grasslandFireDangerIndex\n* probabilityOfThunder\n* davisStabilityIndex\n* atmosphericDispersionIndex\n* lowVisibilityOccurrenceRiskIndex\n* stability\n* redFlagThreatIndex\n',
  },
)

export type Gridpoint = Static<typeof GridpointSchema>

export const GridpointGeoJsonSchema = Type.Intersect(
  [GeoJsonFeatureSchema, Type.Object({ properties: Type.Optional(GridpointSchema) })],
  { ref: 'GridpointGeoJson' },
)

export type GridpointGeoJson = Static<typeof GridpointGeoJsonSchema>

export const GridpointJsonLdSchema = GridpointSchema

export type GridpointJsonLd = Static<typeof GridpointJsonLdSchema>

export const GridpointForecastUnitsSchema = Type.Optional(
  Type.Union([Type.Literal('us'), Type.Literal('si')], {
    ref: 'GridpointForecastUnits',
    description: 'Denotes the units used in the textual portions of the forecast.',
    default: 'us',
  }),
)

export type GridpointForecastUnits = Static<typeof GridpointForecastUnitsSchema>

export const Gridpoint12hForecastPeriodSchema = Type.Object(
  {
    number: Type.Optional(Type.Integer({ minimum: 1, description: 'Sequential period number.' })),
    name: Type.Optional(
      Type.String({
        description:
          'A textual identifier for the period. This value will not be present for hourly forecasts.\n',
        examples: ['Tuesday Night'],
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The starting time that this forecast period is valid for.',
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The ending time that this forecast period is valid for.',
      }),
    ),
    isDaytime: Type.Optional(
      Type.Boolean({ description: 'Indicates whether this period is daytime or nighttime.' }),
    ),
    temperature: Type.Optional(
      Type.Union([QuantitativeValueSchema, Type.Integer()], {
        description:
          'High/low temperature for the period, depending on whether the period is day or night.\nThis property as an integer value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.\n',
      }),
    ),
    temperatureUnit: Type.Optional(
      Type.Union([Type.Literal('F'), Type.Literal('C')], {
        description:
          'The unit of the temperature value (Fahrenheit or Celsius).\nThis property is deprecated. Future versions will indicate the unit within the quantitative value object for the temperature property. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.\n',
        deprecated: true,
      }),
    ),
    temperatureTrend: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('rising'), Type.Literal('falling')], {
          description:
            'If not null, indicates a non-diurnal temperature trend for the period (either rising temperature overnight, or falling temperature during the day)\n',
        }),
        Type.Null(),
      ]),
    ),
    probabilityOfPrecipitation: Type.Optional(QuantitativeValueSchema),
    windSpeed: Type.Optional(
      Type.Union([QuantitativeValueSchema, Type.String()], {
        description:
          'Wind speed for the period.\nThis property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.\n',
      }),
    ),
    windGust: Type.Optional(
      Type.Union([QuantitativeValueSchema, Type.String(), Type.Null()], {
        description:
          'Peak wind gust for the period.\nThis property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.\n',
      }),
    ),
    windDirection: Type.Optional(
      Type.Union(
        [
          Type.Literal('N'),
          Type.Literal('NNE'),
          Type.Literal('NE'),
          Type.Literal('ENE'),
          Type.Literal('E'),
          Type.Literal('ESE'),
          Type.Literal('SE'),
          Type.Literal('SSE'),
          Type.Literal('S'),
          Type.Literal('SSW'),
          Type.Literal('SW'),
          Type.Literal('WSW'),
          Type.Literal('W'),
          Type.Literal('WNW'),
          Type.Literal('NW'),
          Type.Literal('NNW'),
        ],
        {
          description:
            'The prevailing direction of the wind for the period, using a 16-point compass.',
        },
      ),
    ),
    icon: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'A link to an icon representing the forecast summary.',
        deprecated: true,
      }),
    ),
    shortForecast: Type.Optional(
      Type.String({ description: 'A brief textual forecast summary for the period.' }),
    ),
    detailedForecast: Type.Optional(
      Type.String({ description: 'A detailed textual forecast for the period.' }),
    ),
  },
  {
    ref: 'Gridpoint12hForecastPeriod',
    additionalProperties: false,
    description:
      'An object containing forecast information for a specific time period (generally 12-hour or 1-hour).\n',
  },
)

export type Gridpoint12hForecastPeriod = Static<typeof Gridpoint12hForecastPeriodSchema>

export const Gridpoint12hForecastSchema = Type.Object(
  {
    '@context': Type.Optional(JsonLdContextSchema),
    geometry: Type.Optional(GeometryStringSchema),
    units: Type.Optional(GridpointForecastUnitsSchema),
    forecastGenerator: Type.Optional(
      Type.String({
        description:
          'The internal generator class used to create the forecast text (used for NWS debugging).',
      }),
    ),
    generatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time this forecast data was generated.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The last update time of the data this forecast was generated from.',
      }),
    ),
    validTimes: Type.Optional(ISO8601IntervalSchema),
    elevation: Type.Optional(QuantitativeValueSchema),
    periods: Type.Optional(
      Type.Array(Gridpoint12hForecastPeriodSchema, {
        description: 'An array of forecast periods.',
      }),
    ),
  },
  {
    ref: 'Gridpoint12hForecast',
    additionalProperties: false,
    description: 'A multi-day forecast for a 2.5km grid square.',
  },
)

export type Gridpoint12hForecast = Static<typeof Gridpoint12hForecastSchema>

export const GridpointHourlyForecastPeriodSchema = Type.Object(
  {
    number: Type.Optional(Type.Integer({ minimum: 1, description: 'Sequential period number.' })),
    name: Type.Optional(
      Type.String({
        description:
          'A textual identifier for the period. This value will not be present for hourly forecasts.\n',
        examples: ['Tuesday Night'],
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The starting time that this forecast period is valid for.',
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The ending time that this forecast period is valid for.',
      }),
    ),
    isDaytime: Type.Optional(
      Type.Boolean({ description: 'Indicates whether this period is daytime or nighttime.' }),
    ),
    temperature: Type.Optional(
      Type.Union([QuantitativeValueSchema, Type.Integer()], {
        description:
          'High/low temperature for the period, depending on whether the period is day or night.\nThis property as an integer value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.\n',
      }),
    ),
    temperatureUnit: Type.Optional(
      Type.Union([Type.Literal('F'), Type.Literal('C')], {
        description:
          'The unit of the temperature value (Fahrenheit or Celsius).\nThis property is deprecated. Future versions will indicate the unit within the quantitative value object for the temperature property. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.\n',
        deprecated: true,
      }),
    ),
    temperatureTrend: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('rising'), Type.Literal('falling')], {
          description:
            'If not null, indicates a non-diurnal temperature trend for the period (either rising temperature overnight, or falling temperature during the day)\n',
        }),
        Type.Null(),
      ]),
    ),
    probabilityOfPrecipitation: Type.Optional(QuantitativeValueSchema),
    dewpoint: Type.Optional(QuantitativeValueSchema),
    relativeHumidity: Type.Optional(QuantitativeValueSchema),
    windSpeed: Type.Optional(
      Type.Union([QuantitativeValueSchema, Type.String()], {
        description:
          'Wind speed for the period.\nThis property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.\n',
      }),
    ),
    windGust: Type.Optional(
      Type.Union([QuantitativeValueSchema, Type.String(), Type.Null()], {
        description:
          'Peak wind gust for the period.\nThis property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.\n',
      }),
    ),
    windDirection: Type.Optional(
      Type.Union(
        [
          Type.Literal('N'),
          Type.Literal('NNE'),
          Type.Literal('NE'),
          Type.Literal('ENE'),
          Type.Literal('E'),
          Type.Literal('ESE'),
          Type.Literal('SE'),
          Type.Literal('SSE'),
          Type.Literal('S'),
          Type.Literal('SSW'),
          Type.Literal('SW'),
          Type.Literal('WSW'),
          Type.Literal('W'),
          Type.Literal('WNW'),
          Type.Literal('NW'),
          Type.Literal('NNW'),
        ],
        {
          description:
            'The prevailing direction of the wind for the period, using a 16-point compass.',
        },
      ),
    ),
    icon: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'A link to an icon representing the forecast summary.',
        deprecated: true,
      }),
    ),
    shortForecast: Type.Optional(
      Type.String({ description: 'A brief textual forecast summary for the period.' }),
    ),
    detailedForecast: Type.Optional(
      Type.String({ description: 'A detailed textual forecast for the period.' }),
    ),
  },
  {
    ref: 'GridpointHourlyForecastPeriod',
    additionalProperties: false,
    description:
      'An object containing forecast information for a specific time period (generally 12-hour or 1-hour).\n',
  },
)

export type GridpointHourlyForecastPeriod = Static<typeof GridpointHourlyForecastPeriodSchema>

export const GridpointHourlyForecastSchema = Type.Object(
  {
    '@context': Type.Optional(JsonLdContextSchema),
    geometry: Type.Optional(GeometryStringSchema),
    units: Type.Optional(GridpointForecastUnitsSchema),
    forecastGenerator: Type.Optional(
      Type.String({
        description:
          'The internal generator class used to create the forecast text (used for NWS debugging).',
      }),
    ),
    generatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time this forecast data was generated.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The last update time of the data this forecast was generated from.',
      }),
    ),
    validTimes: Type.Optional(ISO8601IntervalSchema),
    elevation: Type.Optional(QuantitativeValueSchema),
    periods: Type.Optional(
      Type.Array(GridpointHourlyForecastPeriodSchema, {
        description: 'An array of forecast periods.',
      }),
    ),
  },
  {
    ref: 'GridpointHourlyForecast',
    additionalProperties: false,
    description: 'An hourly forecast for a 2.5km grid square.',
  },
)

export type GridpointHourlyForecast = Static<typeof GridpointHourlyForecastSchema>

export const Gridpoint12hForecastGeoJsonSchema = Type.Intersect(
  [GeoJsonFeatureSchema, Type.Object({ properties: Type.Optional(Gridpoint12hForecastSchema) })],
  { ref: 'Gridpoint12hForecastGeoJson' },
)

export type Gridpoint12hForecastGeoJson = Static<typeof Gridpoint12hForecastGeoJsonSchema>

export const GridpointHourlyForecastGeoJsonSchema = Type.Intersect(
  [GeoJsonFeatureSchema, Type.Object({ properties: Type.Optional(GridpointHourlyForecastSchema) })],
  { ref: 'GridpointHourlyForecastGeoJson' },
)

export type GridpointHourlyForecastGeoJson = Static<typeof GridpointHourlyForecastGeoJsonSchema>

export const Gridpoint12hForecastJsonLdSchema = Type.Intersect(
  [
    Gridpoint12hForecastSchema,
    Type.Object({ '@context': JsonLdContextSchema, geometry: GeometryStringSchema }),
  ],
  { ref: 'Gridpoint12hForecastJsonLd' },
)

export type Gridpoint12hForecastJsonLd = Static<typeof Gridpoint12hForecastJsonLdSchema>

export const GridpointHourlyForecastJsonLdSchema = Type.Intersect(
  [
    GridpointHourlyForecastSchema,
    Type.Object({ '@context': JsonLdContextSchema, geometry: GeometryStringSchema }),
  ],
  { ref: 'GridpointHourlyForecastJsonLd' },
)

export type GridpointHourlyForecastJsonLd = Static<typeof GridpointHourlyForecastJsonLdSchema>

export const ISO8601DurationSchema = Type.String({
  ref: 'ISO8601Duration',
  pattern: '^P(\\d+Y)?(\\d+M)?(\\d+D)?(T(\\d+H)?(\\d+M)?(\\d+S)?)?$',
  description: 'A time duration in ISO 8601 format.',
  examples: ['P2DT12H'],
})

export type ISO8601Duration = Static<typeof ISO8601DurationSchema>

export const LandRegionCodeSchema = Type.Union(
  [
    Type.Literal('AR'),
    Type.Literal('CR'),
    Type.Literal('ER'),
    Type.Literal('PR'),
    Type.Literal('SR'),
    Type.Literal('WR'),
  ],
  {
    ref: 'LandRegionCode',
    description:
      'Land region code. These correspond to the six NWS regional headquarters:\n* AR: Alaska Region\n* CR: Central Region\n* ER: Eastern Region\n* PR: Pacific Region\n* SR: Southern Region\n* WR: Western Region\n',
  },
)

export type LandRegionCode = Static<typeof LandRegionCodeSchema>

export const MarineRegionCodeSchema = Type.Union(
  [
    Type.Literal('AL'),
    Type.Literal('AT'),
    Type.Literal('GL'),
    Type.Literal('GM'),
    Type.Literal('PA'),
    Type.Literal('PI'),
  ],
  {
    ref: 'MarineRegionCode',
    description:
      'Marine region code. These are groups of marine areas combined.\n* AL: Alaska waters (PK)\n* AT: Atlantic Ocean (AM, AN)\n* GL: Great Lakes (LC, LE, LH, LM, LO, LS, SL)\n* GM: Gulf of Mexico (GM)\n* PA: Eastern Pacific Ocean and U.S. West Coast (PZ)\n* PI: Central and Western Pacific (PH, PM, PS)\n',
  },
)

export type MarineRegionCode = Static<typeof MarineRegionCodeSchema>

export const MetarPhenomenonSchema = Type.Object(
  {
    intensity: Type.Union([
      Type.Union([Type.Literal('light'), Type.Literal('heavy')]),
      Type.Null(),
    ]),
    modifier: Type.Union([
      Type.Union([
        Type.Literal('patches'),
        Type.Literal('blowing'),
        Type.Literal('low_drifting'),
        Type.Literal('freezing'),
        Type.Literal('shallow'),
        Type.Literal('partial'),
        Type.Literal('showers'),
      ]),
      Type.Null(),
    ]),
    weather: Type.Union([
      Type.Literal('fog_mist'),
      Type.Literal('dust_storm'),
      Type.Literal('dust'),
      Type.Literal('drizzle'),
      Type.Literal('funnel_cloud'),
      Type.Literal('fog'),
      Type.Literal('smoke'),
      Type.Literal('hail'),
      Type.Literal('snow_pellets'),
      Type.Literal('haze'),
      Type.Literal('ice_crystals'),
      Type.Literal('ice_pellets'),
      Type.Literal('dust_whirls'),
      Type.Literal('spray'),
      Type.Literal('rain'),
      Type.Literal('sand'),
      Type.Literal('snow_grains'),
      Type.Literal('snow'),
      Type.Literal('squalls'),
      Type.Literal('sand_storm'),
      Type.Literal('thunderstorms'),
      Type.Literal('unknown'),
      Type.Literal('volcanic_ash'),
    ]),
    rawString: Type.String(),
    inVicinity: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'MetarPhenomenon',
    additionalProperties: false,
    description: 'An object representing a decoded METAR phenomenon string.',
  },
)

export type MetarPhenomenon = Static<typeof MetarPhenomenonSchema>

export const MetarSkyCoverageSchema = Type.Union(
  [
    Type.Literal('OVC'),
    Type.Literal('BKN'),
    Type.Literal('SCT'),
    Type.Literal('FEW'),
    Type.Literal('SKC'),
    Type.Literal('CLR'),
    Type.Literal('VV'),
  ],
  { ref: 'MetarSkyCoverage' },
)

export type MetarSkyCoverage = Static<typeof MetarSkyCoverageSchema>

export const NWSConnectDocumentMetadataSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    startTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time when the document becomes active. ISO8601 datetime.',
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time when the document becomes inactive. ISO8601 datetime.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the document was last updated. ISO8601 datetime.',
      }),
    ),
    title: Type.Optional(Type.String({ maxLength: 50, description: 'A short title.' })),
    description: Type.Optional(
      Type.String({ description: 'A longer description and/or caption.' }),
    ),
    priority: Type.Optional(
      Type.Boolean({ description: 'An indicator that a weather story should be emphasized.' }),
    ),
    download: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The URL of the media content for the weather story.',
      }),
    ),
  },
  { ref: 'NWSConnectDocumentMetadata', description: 'Metadata for an NWS Connect document.' },
)

export type NWSConnectDocumentMetadata = Static<typeof NWSConnectDocumentMetadataSchema>

export const NWSForecastOfficeIdSchema = Type.Union(
  [
    Type.Literal('AKQ'),
    Type.Literal('ALY'),
    Type.Literal('BGM'),
    Type.Literal('BOX'),
    Type.Literal('BTV'),
    Type.Literal('BUF'),
    Type.Literal('CAE'),
    Type.Literal('CAR'),
    Type.Literal('CHS'),
    Type.Literal('CLE'),
    Type.Literal('CTP'),
    Type.Literal('GSP'),
    Type.Literal('GYX'),
    Type.Literal('ILM'),
    Type.Literal('ILN'),
    Type.Literal('LWX'),
    Type.Literal('MHX'),
    Type.Literal('OKX'),
    Type.Literal('PBZ'),
    Type.Literal('PHI'),
    Type.Literal('RAH'),
    Type.Literal('RLX'),
    Type.Literal('RNK'),
    Type.Literal('ABQ'),
    Type.Literal('AMA'),
    Type.Literal('BMX'),
    Type.Literal('BRO'),
    Type.Literal('CRP'),
    Type.Literal('EPZ'),
    Type.Literal('EWX'),
    Type.Literal('FFC'),
    Type.Literal('FWD'),
    Type.Literal('HGX'),
    Type.Literal('HUN'),
    Type.Literal('JAN'),
    Type.Literal('JAX'),
    Type.Literal('KEY'),
    Type.Literal('LCH'),
    Type.Literal('LIX'),
    Type.Literal('LUB'),
    Type.Literal('LZK'),
    Type.Literal('MAF'),
    Type.Literal('MEG'),
    Type.Literal('MFL'),
    Type.Literal('MLB'),
    Type.Literal('MOB'),
    Type.Literal('MRX'),
    Type.Literal('OHX'),
    Type.Literal('OUN'),
    Type.Literal('SHV'),
    Type.Literal('SJT'),
    Type.Literal('SJU'),
    Type.Literal('TAE'),
    Type.Literal('TBW'),
    Type.Literal('TSA'),
    Type.Literal('ABR'),
    Type.Literal('APX'),
    Type.Literal('ARX'),
    Type.Literal('BIS'),
    Type.Literal('BOU'),
    Type.Literal('CYS'),
    Type.Literal('DDC'),
    Type.Literal('DLH'),
    Type.Literal('DMX'),
    Type.Literal('DTX'),
    Type.Literal('DVN'),
    Type.Literal('EAX'),
    Type.Literal('FGF'),
    Type.Literal('FSD'),
    Type.Literal('GID'),
    Type.Literal('GJT'),
    Type.Literal('GLD'),
    Type.Literal('GRB'),
    Type.Literal('GRR'),
    Type.Literal('ICT'),
    Type.Literal('ILX'),
    Type.Literal('IND'),
    Type.Literal('IWX'),
    Type.Literal('JKL'),
    Type.Literal('LBF'),
    Type.Literal('LMK'),
    Type.Literal('LOT'),
    Type.Literal('LSX'),
    Type.Literal('MKX'),
    Type.Literal('MPX'),
    Type.Literal('MQT'),
    Type.Literal('OAX'),
    Type.Literal('PAH'),
    Type.Literal('PUB'),
    Type.Literal('RIW'),
    Type.Literal('SGF'),
    Type.Literal('TOP'),
    Type.Literal('UNR'),
    Type.Literal('BOI'),
    Type.Literal('BYZ'),
    Type.Literal('EKA'),
    Type.Literal('FGZ'),
    Type.Literal('GGW'),
    Type.Literal('HNX'),
    Type.Literal('LKN'),
    Type.Literal('LOX'),
    Type.Literal('MFR'),
    Type.Literal('MSO'),
    Type.Literal('MTR'),
    Type.Literal('OTX'),
    Type.Literal('PDT'),
    Type.Literal('PIH'),
    Type.Literal('PQR'),
    Type.Literal('PSR'),
    Type.Literal('REV'),
    Type.Literal('SEW'),
    Type.Literal('SGX'),
    Type.Literal('SLC'),
    Type.Literal('STO'),
    Type.Literal('TFX'),
    Type.Literal('TWC'),
    Type.Literal('VEF'),
    Type.Literal('AER'),
    Type.Literal('AFC'),
    Type.Literal('AFG'),
    Type.Literal('AJK'),
    Type.Literal('ALU'),
    Type.Literal('GUM'),
    Type.Literal('HPA'),
    Type.Literal('HFO'),
    Type.Literal('PPG'),
    Type.Literal('PQE'),
    Type.Literal('PQW'),
    Type.Literal('STU'),
    Type.Literal('NH1'),
    Type.Literal('NH2'),
    Type.Literal('ONA'),
    Type.Literal('ONP'),
  ],
  { ref: 'NWSForecastOfficeId', description: 'Three-letter identifier for a NWS office.' },
)

export type NWSForecastOfficeId = Static<typeof NWSForecastOfficeIdSchema>

export const NWSNationalHQIdSchema = Type.Literal('NWS', {
  ref: 'NWSNationalHQId',
  description: 'Three-letter identifier for NWS National HQ.',
})

export type NWSNationalHQId = Static<typeof NWSNationalHQIdSchema>

export const NWSRegionalHQIdSchema = Type.Union(
  [
    Type.Literal('ARH'),
    Type.Literal('CRH'),
    Type.Literal('ERH'),
    Type.Literal('PRH'),
    Type.Literal('SRH'),
    Type.Literal('WRH'),
  ],
  { ref: 'NWSRegionalHQId', description: 'Three-letter identifier for a NWS Regional HQ.' },
)

export type NWSRegionalHQId = Static<typeof NWSRegionalHQIdSchema>

export const NWSOfficeIdSchema = Type.Union(
  [NWSForecastOfficeIdSchema, NWSRegionalHQIdSchema, NWSNationalHQIdSchema],
  { ref: 'NWSOfficeId' },
)

export type NWSOfficeId = Static<typeof NWSOfficeIdSchema>

export const NWSZoneTypeSchema = Type.Union(
  [
    Type.Literal('land'),
    Type.Literal('marine'),
    Type.Literal('forecast'),
    Type.Literal('public'),
    Type.Literal('coastal'),
    Type.Literal('offshore'),
    Type.Literal('fire'),
    Type.Literal('county'),
  ],
  { ref: 'NWSZoneType' },
)

export type NWSZoneType = Static<typeof NWSZoneTypeSchema>

export const ObservationSchema = Type.Object(
  {
    '@context': Type.Optional(JsonLdContextSchema),
    geometry: Type.Optional(GeometryStringSchema),
    '@id': Type.Optional(Type.String({ format: 'uri' })),
    '@type': Type.Optional(Type.Literal('wx:ObservationStation')),
    elevation: Type.Optional(QuantitativeValueSchema),
    station: Type.Optional(Type.String({ format: 'uri' })),
    stationId: Type.Optional(Type.String()),
    stationName: Type.Optional(Type.String()),
    timestamp: Type.Optional(Type.String({ format: 'date-time' })),
    rawMessage: Type.Optional(Type.String()),
    textDescription: Type.Optional(Type.String()),
    icon: Type.Optional(
      Type.Union([Type.String({ format: 'uri', deprecated: true }), Type.Null()]),
    ),
    presentWeather: Type.Optional(Type.Array(MetarPhenomenonSchema)),
    temperature: Type.Optional(QuantitativeValueSchema),
    dewpoint: Type.Optional(QuantitativeValueSchema),
    windDirection: Type.Optional(QuantitativeValueSchema),
    windSpeed: Type.Optional(QuantitativeValueSchema),
    windGust: Type.Optional(QuantitativeValueSchema),
    barometricPressure: Type.Optional(QuantitativeValueSchema),
    seaLevelPressure: Type.Optional(QuantitativeValueSchema),
    visibility: Type.Optional(QuantitativeValueSchema),
    maxTemperatureLast24Hours: Type.Optional(QuantitativeValueSchema),
    minTemperatureLast24Hours: Type.Optional(QuantitativeValueSchema),
    precipitationLastHour: Type.Optional(QuantitativeValueSchema),
    precipitationLast3Hours: Type.Optional(QuantitativeValueSchema),
    precipitationLast6Hours: Type.Optional(QuantitativeValueSchema),
    relativeHumidity: Type.Optional(QuantitativeValueSchema),
    windChill: Type.Optional(QuantitativeValueSchema),
    heatIndex: Type.Optional(QuantitativeValueSchema),
    cloudLayers: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object(
            { base: QuantitativeValueSchema, amount: MetarSkyCoverageSchema },
            { additionalProperties: false },
          ),
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Observation', additionalProperties: false },
)

export type Observation = Static<typeof ObservationSchema>

export const ObservationGeoJsonSchema = Type.Intersect(
  [GeoJsonFeatureSchema, Type.Object({ properties: Type.Optional(ObservationSchema) })],
  { ref: 'ObservationGeoJson' },
)

export type ObservationGeoJson = Static<typeof ObservationGeoJsonSchema>

export const ObservationJsonLdSchema = ObservationSchema

export type ObservationJsonLd = Static<typeof ObservationJsonLdSchema>

export const ObservationCollectionGeoJsonSchema = Type.Intersect(
  [
    GeoJsonFeatureCollectionSchema,
    Type.Object({
      features: Type.Optional(
        Type.Array(Type.Object({ properties: Type.Optional(ObservationSchema) })),
      ),
      pagination: Type.Optional(PaginationInfoSchema),
    }),
  ],
  { ref: 'ObservationCollectionGeoJson' },
)

export type ObservationCollectionGeoJson = Static<typeof ObservationCollectionGeoJsonSchema>

export const ObservationCollectionJsonLdSchema = Type.Object(
  {
    '@context': Type.Optional(JsonLdContextSchema),
    '@graph': Type.Optional(Type.Array(ObservationSchema)),
    pagination: Type.Optional(PaginationInfoSchema),
  },
  { ref: 'ObservationCollectionJsonLd', additionalProperties: false },
)

export type ObservationCollectionJsonLd = Static<typeof ObservationCollectionJsonLdSchema>

export const ObservationStationSchema = Type.Object(
  {
    '@context': Type.Optional(JsonLdContextSchema),
    geometry: Type.Optional(GeometryStringSchema),
    '@id': Type.Optional(Type.String({ format: 'uri' })),
    '@type': Type.Optional(Type.Literal('wx:ObservationStation')),
    elevation: Type.Optional(QuantitativeValueSchema),
    stationIdentifier: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    timeZone: Type.Optional(Type.String()),
    provider: Type.Optional(
      Type.String({
        description: 'The data provider for this station. E.g., "ASOS," "MesoWest," etc.',
      }),
    ),
    subProvider: Type.Optional(
      Type.String({
        description: 'The sub-provider of for this station. E.g., "FAA," "DOT," etc.',
      }),
    ),
    forecast: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'A link to the NWS public forecast zone containing this station.',
      }),
    ),
    county: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'A link to the NWS county zone containing this station.',
      }),
    ),
    fireWeatherZone: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'A link to the NWS fire weather forecast zone containing this station.',
      }),
    ),
    distance: Type.Optional(QuantitativeValueSchema),
    bearing: Type.Optional(QuantitativeValueSchema),
  },
  { ref: 'ObservationStation', additionalProperties: false },
)

export type ObservationStation = Static<typeof ObservationStationSchema>

export const ObservationStationGeoJsonSchema = Type.Intersect(
  [GeoJsonFeatureSchema, Type.Object({ properties: Type.Optional(ObservationStationSchema) })],
  { ref: 'ObservationStationGeoJson' },
)

export type ObservationStationGeoJson = Static<typeof ObservationStationGeoJsonSchema>

export const ObservationStationJsonLdSchema = Type.Intersect(
  [
    ObservationStationSchema,
    Type.Object({ '@context': JsonLdContextSchema, geometry: GeometryStringSchema }),
  ],
  { ref: 'ObservationStationJsonLd' },
)

export type ObservationStationJsonLd = Static<typeof ObservationStationJsonLdSchema>

export const ObservationStationCollectionGeoJsonSchema = Type.Intersect(
  [
    GeoJsonFeatureCollectionSchema,
    Type.Object({
      features: Type.Optional(
        Type.Array(Type.Object({ properties: Type.Optional(ObservationStationSchema) })),
      ),
      observationStations: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
      pagination: Type.Optional(PaginationInfoSchema),
    }),
  ],
  { ref: 'ObservationStationCollectionGeoJson' },
)

export type ObservationStationCollectionGeoJson = Static<
  typeof ObservationStationCollectionGeoJsonSchema
>

export const ObservationStationCollectionJsonLdSchema = Type.Object(
  {
    '@context': Type.Optional(JsonLdContextSchema),
    '@graph': Type.Optional(Type.Array(ObservationStationSchema)),
    observationStations: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
    pagination: Type.Optional(PaginationInfoSchema),
  },
  { ref: 'ObservationStationCollectionJsonLd', additionalProperties: false },
)

export type ObservationStationCollectionJsonLd = Static<
  typeof ObservationStationCollectionJsonLdSchema
>

export const OfficeBriefingSchema = NWSConnectDocumentMetadataSchema

export type OfficeBriefing = Static<typeof OfficeBriefingSchema>

export const OfficeHeadlineSchema = Type.Object(
  {
    '@context': Type.Optional(JsonLdContextSchema),
    '@id': Type.Optional(Type.String({ format: 'uri' })),
    id: Type.Optional(Type.String()),
    office: Type.Optional(Type.String({ format: 'uri' })),
    important: Type.Optional(Type.Boolean()),
    issuanceTime: Type.Optional(Type.String({ format: 'date-time' })),
    link: Type.Optional(Type.String({ format: 'uri' })),
    name: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    summary: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    content: Type.Optional(Type.String()),
  },
  { ref: 'OfficeHeadline' },
)

export type OfficeHeadline = Static<typeof OfficeHeadlineSchema>

export const OfficeHeadlineCollectionSchema = Type.Object(
  { '@context': JsonLdContextSchema, '@graph': Type.Array(OfficeHeadlineSchema) },
  { ref: 'OfficeHeadlineCollection', additionalProperties: false },
)

export type OfficeHeadlineCollection = Static<typeof OfficeHeadlineCollectionSchema>

export const OfficeWeatherStorySchema = Type.Intersect(
  [
    NWSConnectDocumentMetadataSchema,
    Type.Object({
      altText: Type.Optional(
        Type.String({
          description:
            'Alternative text description of the content of the image for assistive technology.',
        }),
      ),
      order: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 7,
          description:
            'The order in which a weather story should be displayed. Unique for each object.',
        }),
      ),
    }),
  ],
  { ref: 'OfficeWeatherStory' },
)

export type OfficeWeatherStory = Static<typeof OfficeWeatherStorySchema>

export const OfficeWeatherStoryCollectionSchema = Type.Array(OfficeWeatherStorySchema, {
  ref: 'OfficeWeatherStoryCollection',
})

export type OfficeWeatherStoryCollection = Static<typeof OfficeWeatherStoryCollectionSchema>

export const RelativeLocationSchema = Type.Object(
  {
    city: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
    distance: Type.Optional(QuantitativeValueSchema),
    bearing: Type.Optional(QuantitativeValueSchema),
  },
  { ref: 'RelativeLocation' },
)

export type RelativeLocation = Static<typeof RelativeLocationSchema>

export const RelativeLocationGeoJsonSchema = Type.Intersect(
  [GeoJsonFeatureSchema, Type.Object({ properties: Type.Optional(RelativeLocationSchema) })],
  { ref: 'RelativeLocationGeoJson' },
)

export type RelativeLocationGeoJson = Static<typeof RelativeLocationGeoJsonSchema>

export const RelativeLocationJsonLdSchema = Type.Intersect(
  [RelativeLocationSchema, Type.Object({ geometry: GeometryStringSchema })],
  { ref: 'RelativeLocationJsonLd' },
)

export type RelativeLocationJsonLd = Static<typeof RelativeLocationJsonLdSchema>

export const PointSchema = Type.Object(
  {
    '@context': Type.Optional(JsonLdContextSchema),
    geometry: Type.Optional(GeometryStringSchema),
    '@id': Type.Optional(Type.String({ format: 'uri' })),
    '@type': Type.Optional(Type.Literal('wx:Point')),
    cwa: Type.Optional(NWSForecastOfficeIdSchema),
    type: Type.Optional(
      Type.Union([Type.Literal('land'), Type.Literal('marine')], {
        description: 'Whether the specific point is on land or marine',
      }),
    ),
    forecastOffice: Type.Optional(Type.String({ format: 'uri' })),
    gridId: Type.Optional(NWSForecastOfficeIdSchema),
    gridX: Type.Optional(Type.Integer({ minimum: 0 })),
    gridY: Type.Optional(Type.Integer({ minimum: 0 })),
    forecast: Type.Optional(Type.String({ format: 'uri' })),
    forecastHourly: Type.Optional(Type.String({ format: 'uri' })),
    forecastGridData: Type.Optional(Type.String({ format: 'uri' })),
    observationStations: Type.Optional(Type.String({ format: 'uri' })),
    relativeLocation: Type.Optional(
      Type.Union([RelativeLocationGeoJsonSchema, RelativeLocationJsonLdSchema]),
    ),
    forecastZone: Type.Optional(Type.String({ format: 'uri' })),
    county: Type.Optional(Type.String({ format: 'uri' })),
    fireWeatherZone: Type.Optional(Type.String({ format: 'uri' })),
    timeZone: Type.Optional(Type.String()),
    radarStation: Type.Optional(Type.String()),
    astronomicalData: Type.Optional(AstronomicalDataSchema),
    nwr: Type.Optional(
      Type.Object(
        {
          transmitter: Type.Optional(
            Type.Union([Type.String({ description: 'Transmitter callsign' }), Type.Null()]),
          ),
          sameCode: Type.Optional(
            Type.String({ description: "The SAME code of this point's county" }),
          ),
          areaBroadcast: Type.Optional(
            Type.Union([
              Type.String({
                format: 'uri',
                description: 'A link to the area NWR broadcast from this transmitter',
              }),
              Type.Null(),
            ]),
          ),
          pointBroadcast: Type.Optional(
            Type.Union([
              Type.String({
                format: 'uri',
                description: 'A link to the local NWR broadcast for this point',
              }),
              Type.Null(),
            ]),
          ),
        },
        { description: 'NOAA Weather Radio metadata for this point' },
      ),
    ),
  },
  { ref: 'Point' },
)

export type Point = Static<typeof PointSchema>

export const PointGeoJsonSchema = Type.Intersect(
  [GeoJsonFeatureSchema, Type.Object({ properties: Type.Optional(PointSchema) })],
  { ref: 'PointGeoJson' },
)

export type PointGeoJson = Static<typeof PointGeoJsonSchema>

export const PointJsonLdSchema = Type.Intersect(
  [PointSchema, Type.Object({ '@context': JsonLdContextSchema, geometry: GeometryStringSchema })],
  { ref: 'PointJsonLd' },
)

export type PointJsonLd = Static<typeof PointJsonLdSchema>

export const PointStringSchema = Type.String({
  ref: 'PointString',
  pattern: '^(-?\\d+(?:\\.\\d+)?),(-?\\d+(?:\\.\\d+)?)$',
})

export type PointString = Static<typeof PointStringSchema>

export const ProblemDetailSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'A URI reference (RFC 3986) that identifies the problem type. This is only an identifier and is not necessarily a resolvable URL.\n',
        examples: ['urn:noaa:nws:api:UnexpectedProblem'],
        default: 'about:blank',
      }),
    ),
    title: Type.String({
      description: 'A short, human-readable summary of the problem type.',
      examples: ['Unexpected Problem'],
    }),
    status: Type.Number({
      minimum: 100,
      maximum: 999,
      description:
        'The HTTP status code (RFC 7231, Section 6) generated by the origin server for this occurrence of the problem.\n',
      examples: [500],
    }),
    detail: Type.String({
      description: 'A human-readable explanation specific to this occurrence of the problem.',
      examples: ['An unexpected problem has occurred.'],
    }),
    instance: Type.String({
      format: 'uri',
      description:
        'A URI reference (RFC 3986) that identifies the specific occurrence of the problem. This is only an identifier and is not necessarily a resolvable URL.\n',
      examples: ['urn:noaa:nws:api:request:493c3a1d-f87e-407f-ae2c-24483f5aab63'],
    }),
    correlationId: Type.String({
      description:
        'A unique identifier for the request, used for NWS debugging purposes. Please include this identifier with any correspondence to help us investigate your issue.\n',
      examples: ['493c3a1d-f87e-407f-ae2c-24483f5aab63'],
    }),
  },
  {
    ref: 'ProblemDetail',
    description:
      'Detail about an error. This document conforms to RFC 7807 (Problem Details for HTTP APIs).',
  },
)

export type ProblemDetail = Static<typeof ProblemDetailSchema>

export const RegionCodeSchema = Type.Union([LandRegionCodeSchema, MarineRegionCodeSchema], {
  ref: 'RegionCode',
})

export type RegionCode = Static<typeof RegionCodeSchema>

export const SigmetSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uri' })),
    issueTime: Type.Optional(Type.String({ format: 'date-time' })),
    fir: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    atsu: Type.Optional(ATSUIdentifierSchema),
    sequence: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    phenomenon: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    start: Type.Optional(Type.String({ format: 'date-time' })),
    end: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'Sigmet', additionalProperties: false },
)

export type Sigmet = Static<typeof SigmetSchema>

export const SigmetGeoJsonSchema = Type.Intersect(
  [GeoJsonFeatureSchema, Type.Object({ properties: Type.Optional(SigmetSchema) })],
  { ref: 'SigmetGeoJson' },
)

export type SigmetGeoJson = Static<typeof SigmetGeoJsonSchema>

export const SigmetCollectionGeoJsonSchema = Type.Intersect(
  [
    GeoJsonFeatureCollectionSchema,
    Type.Object({ features: Type.Optional(Type.Array(SigmetGeoJsonSchema)) }),
  ],
  { ref: 'SigmetCollectionGeoJson' },
)

export type SigmetCollectionGeoJson = Static<typeof SigmetCollectionGeoJsonSchema>

export const SigmetSequenceNumberSchema = Type.String({ ref: 'SigmetSequenceNumber' })

export type SigmetSequenceNumber = Static<typeof SigmetSequenceNumberSchema>

export const TextProductSchema = Type.Object(
  {
    '@context': Type.Optional(JsonLdContextSchema),
    '@id': Type.Optional(Type.String({ format: 'uri' })),
    id: Type.Optional(Type.String()),
    wmoCollectiveId: Type.Optional(Type.String()),
    issuingOffice: Type.Optional(Type.String()),
    issuanceTime: Type.Optional(Type.String({ format: 'date-time' })),
    productCode: Type.Optional(Type.String()),
    productName: Type.Optional(Type.String()),
    productText: Type.Optional(Type.String()),
  },
  { ref: 'TextProduct', additionalProperties: false },
)

export type TextProduct = Static<typeof TextProductSchema>

export const TextProductCollectionSchema = Type.Object(
  {
    '@context': Type.Optional(JsonLdContextSchema),
    '@graph': Type.Optional(Type.Array(TextProductSchema)),
  },
  { ref: 'TextProductCollection', additionalProperties: false },
)

export type TextProductCollection = Static<typeof TextProductCollectionSchema>

export const TextProductTypeCollectionSchema = Type.Object(
  {
    '@context': Type.Optional(JsonLdContextSchema),
    '@graph': Type.Optional(
      Type.Array(
        Type.Object(
          { productCode: Type.String(), productName: Type.String() },
          { additionalProperties: false },
        ),
      ),
    ),
  },
  { ref: 'TextProductTypeCollection', additionalProperties: false },
)

export type TextProductTypeCollection = Static<typeof TextProductTypeCollectionSchema>

export const TextProductLocationCollectionSchema = Type.Object(
  {
    '@context': Type.Optional(JsonLdContextSchema),
    locations: Type.Optional(Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()]))),
  },
  { ref: 'TextProductLocationCollection', additionalProperties: false },
)

export type TextProductLocationCollection = Static<typeof TextProductLocationCollectionSchema>

export const TimeSchema = Type.String({
  ref: 'Time',
  pattern: '^([01][0-9]|2[0-3])[0-5][0-9]$',
  description: 'A time (in HHMM format). This is always specified in UTC (Zulu) time.',
})

export type Time = Static<typeof TimeSchema>

export const ZoneSchema = Type.Object(
  {
    '@context': Type.Optional(JsonLdContextSchema),
    geometry: Type.Optional(GeometryStringSchema),
    '@id': Type.Optional(Type.String({ format: 'uri' })),
    '@type': Type.Optional(Type.Literal('wx:Zone')),
    id: Type.Optional(NWSZoneIDSchema),
    type: Type.Optional(NWSZoneTypeSchema),
    name: Type.Optional(Type.String()),
    effectiveDate: Type.Optional(Type.String({ format: 'date-time' })),
    expirationDate: Type.Optional(Type.String({ format: 'date-time' })),
    state: Type.Optional(Type.Union([StateTerritoryCodeSchema, Type.Literal(''), Type.Null()])),
    forecastOffice: Type.Optional(Type.String({ format: 'uri' })),
    gridIdentifier: Type.Optional(Type.String()),
    awipsLocationIdentifier: Type.Optional(Type.String()),
    cwa: Type.Optional(Type.Array(NWSForecastOfficeIdSchema, { deprecated: true })),
    forecastOffices: Type.Optional(
      Type.Array(Type.String({ format: 'uri' }), { deprecated: true }),
    ),
    timeZone: Type.Optional(Type.Array(Type.String())),
    observationStations: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
    radarStation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Zone', additionalProperties: false },
)

export type Zone = Static<typeof ZoneSchema>

export const ZoneGeoJsonSchema = Type.Intersect(
  [GeoJsonFeatureSchema, Type.Object({ properties: Type.Optional(ZoneSchema) })],
  { ref: 'ZoneGeoJson' },
)

export type ZoneGeoJson = Static<typeof ZoneGeoJsonSchema>

export const ZoneJsonLdSchema = ZoneSchema

export type ZoneJsonLd = Static<typeof ZoneJsonLdSchema>

export const ZoneCollectionGeoJsonSchema = Type.Intersect(
  [
    GeoJsonFeatureCollectionSchema,
    Type.Object({
      features: Type.Optional(Type.Array(Type.Object({ properties: Type.Optional(ZoneSchema) }))),
    }),
  ],
  { ref: 'ZoneCollectionGeoJson' },
)

export type ZoneCollectionGeoJson = Static<typeof ZoneCollectionGeoJsonSchema>

export const ZoneCollectionJsonLdSchema = Type.Object(
  {
    '@context': Type.Optional(JsonLdContextSchema),
    '@graph': Type.Optional(Type.Array(ZoneSchema)),
  },
  { ref: 'ZoneCollectionJsonLd', additionalProperties: false },
)

export type ZoneCollectionJsonLd = Static<typeof ZoneCollectionJsonLdSchema>

export const ZoneForecastSchema = Type.Object(
  {
    '@context': Type.Optional(JsonLdContextSchema),
    geometry: Type.Optional(GeometryStringSchema),
    zone: Type.Optional(
      Type.String({ format: 'uri', description: 'An API link to the zone this forecast is for.' }),
    ),
    updated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time this zone forecast product was published.',
      }),
    ),
    periods: Type.Optional(
      Type.Array(
        Type.Object(
          {
            number: Type.Integer({ description: 'A sequential identifier number.' }),
            name: Type.String({
              description: 'A textual description of the period.',
              examples: ['This Afternoon'],
            }),
            detailedForecast: Type.String({
              description: 'A detailed textual forecast for the period.',
            }),
          },
          { additionalProperties: false },
        ),
        { description: 'An array of forecast periods.' },
      ),
    ),
  },
  {
    ref: 'ZoneForecast',
    additionalProperties: false,
    description: 'An object representing a zone area forecast.',
  },
)

export type ZoneForecast = Static<typeof ZoneForecastSchema>

export const ZoneForecastGeoJsonSchema = Type.Intersect(
  [GeoJsonFeatureSchema, Type.Object({ properties: Type.Optional(ZoneForecastSchema) })],
  { ref: 'ZoneForecastGeoJson' },
)

export type ZoneForecastGeoJson = Static<typeof ZoneForecastGeoJsonSchema>

export const ZoneForecastJsonLdSchema = ZoneForecastSchema

export type ZoneForecastJsonLd = Static<typeof ZoneForecastJsonLdSchema>

export const AlertAreaParamsSchema = resolver(toStandardSchemaV1(Type.Array(AreaCodeSchema)))
export const AlertCertaintyParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(AlertCertaintySchema)),
)
export const AlertCodeParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String({ pattern: '^\\w{3}$' }))),
)
export const AlertEventNameParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String({ pattern: '^[A-Za-z0-9 ]+$' }))),
)
export const AlertMessageTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(Type.Union([Type.Literal('alert'), Type.Literal('update'), Type.Literal('cancel')])),
  ),
)
export const AlertPointParamsSchema = resolver(toStandardSchemaV1(PointStringSchema))
export const AlertRegionParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(MarineRegionCodeSchema)),
)
export const AlertRegionTypeParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('land'), Type.Literal('marine')])),
)
export const AlertSeverityParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(AlertSeveritySchema)),
)
export const AlertStatusParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const AlertUrgencyParamsSchema = resolver(toStandardSchemaV1(Type.Array(AlertUrgencySchema)))
export const AlertZoneParamsSchema = resolver(toStandardSchemaV1(Type.Array(NWSZoneIDSchema)))
export const ATSUIdentifierParamsSchema = resolver(toStandardSchemaV1(ATSUIdentifierSchema))
export const CallSignParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DateParamsSchema = resolver(toStandardSchemaV1(DateSchema))
export const GridpointForecastFeatureFlagsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([Type.Literal('forecast_temperature_qv'), Type.Literal('forecast_wind_speed_qv')]),
    ),
  ),
)
export const GridpointForecastUnitsParamsSchema = resolver(
  toStandardSchemaV1(GridpointForecastUnitsSchema),
)
export const GridpointWFOParamsSchema = resolver(toStandardSchemaV1(NWSForecastOfficeIdSchema))
export const GridpointXParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
        (value) => Number(value) >= 0,
        () => 'must be >= 0',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const GridpointYParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
        (value) => Number(value) >= 0,
        () => 'must be >= 0',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const LatitudeParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
            (value) => Number(value) >= -90,
            () => 'must be >= -90',
          ),
          (value) => Number(value) <= 90,
          () => 'must be <= 90',
        ),
        (value) =>
          ((number) =>
            (Number.isInteger(number) && (1 / 0.0001) % 1 === 0) ||
            ((remainder) =>
              Math.min(
                Math.abs(remainder),
                Math.abs(remainder - 0.0001),
                Math.abs(remainder + 0.0001),
              ) < 1e-10)(number % 0.0001))(Number(value)),
        () => 'must be multiple of 0.0001',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const LongitudeParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
            (value) => Number(value) >= -180,
            () => 'must be >= -180',
          ),
          (value) => Number(value) <= 180,
          () => 'must be <= 180',
        ),
        (value) =>
          ((number) =>
            (Number.isInteger(number) && (1 / 0.0001) % 1 === 0) ||
            ((remainder) =>
              Math.min(
                Math.abs(remainder),
                Math.abs(remainder - 0.0001),
                Math.abs(remainder + 0.0001),
              ) < 1e-10)(number % 0.0001))(Number(value)),
        () => 'must be multiple of 0.0001',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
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
  ),
)
export const NWSCenterWeatherServiceUnitIdParamsSchema = resolver(
  toStandardSchemaV1(NWSCenterWeatherServiceUnitIdSchema),
)
export const NWSOfficeIdParamsSchema = resolver(toStandardSchemaV1(NWSOfficeIdSchema))
export const NWSZoneIdParamsSchema = resolver(toStandardSchemaV1(NWSZoneIDSchema))
export const ObservationStationIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PaginationCursorParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const QueryDateParamsSchema = resolver(toStandardSchemaV1(DateSchema))
export const QueryStartTimeParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const QueryEndTimeParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const SigmetSequenceNumberParamsSchema = resolver(
  toStandardSchemaV1(SigmetSequenceNumberSchema),
)
export const TimeParamsSchema = resolver(toStandardSchemaV1(TimeSchema))

export const CorrelationIdHeaderSchema = resolver(toStandardSchemaV1(Type.String()))
export const RequestIdHeaderSchema = resolver(toStandardSchemaV1(Type.String()))
export const ServerIdHeaderSchema = resolver(toStandardSchemaV1(Type.String()))
export const XApiKeyHeaderSchema = resolver(toStandardSchemaV1(Type.String()))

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
    'application/geo+json': {
      schema: resolver(toStandardSchemaV1(ActiveAlertCollectionGeoJsonSchema)),
    },
    'application/ld+json': {
      schema: resolver(toStandardSchemaV1(ActiveAlertCollectionJsonLdSchema)),
    },
    'application/atom+xml': { schema: resolver(toStandardSchemaV1(AlertAtomFeedSchema)) },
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
    'application/geo+json': { schema: resolver(toStandardSchemaV1(AlertCollectionGeoJsonSchema)) },
    'application/ld+json': { schema: resolver(toStandardSchemaV1(AlertCollectionJsonLdSchema)) },
    'application/atom+xml': { schema: resolver(toStandardSchemaV1(AlertAtomFeedSchema)) },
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
  content: {
    'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemDetailSchema)) },
  },
}
export const Gridpoint12hForecastResponse = {
  description: 'A forecast for a gridpoint.',
  headers: {
    'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
    'X-Request-Id': { $ref: '#/components/headers/RequestId' },
    'X-Server-Id': { $ref: '#/components/headers/ServerId' },
  },
  content: {
    'application/geo+json': {
      schema: resolver(toStandardSchemaV1(Gridpoint12hForecastGeoJsonSchema)),
    },
    'application/ld+json': {
      schema: resolver(toStandardSchemaV1(Gridpoint12hForecastJsonLdSchema)),
    },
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
    'application/geo+json': {
      schema: resolver(toStandardSchemaV1(GridpointHourlyForecastGeoJsonSchema)),
    },
    'application/ld+json': {
      schema: resolver(toStandardSchemaV1(GridpointHourlyForecastJsonLdSchema)),
    },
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
    'application/geo+json': { schema: resolver(toStandardSchemaV1(ObservationGeoJsonSchema)) },
    'application/ld+json': { schema: resolver(toStandardSchemaV1(ObservationSchema)) },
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
    'application/geo+json': {
      schema: resolver(toStandardSchemaV1(ObservationCollectionGeoJsonSchema)),
    },
    'application/ld+json': {
      schema: resolver(toStandardSchemaV1(ObservationCollectionJsonLdSchema)),
    },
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
    'application/geo+json': {
      schema: resolver(toStandardSchemaV1(ObservationStationCollectionGeoJsonSchema)),
    },
    'application/ld+json': {
      schema: resolver(toStandardSchemaV1(ObservationStationCollectionJsonLdSchema)),
    },
  },
}
