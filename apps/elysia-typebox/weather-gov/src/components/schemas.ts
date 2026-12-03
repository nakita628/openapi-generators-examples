import { t } from 'elysia'

export const AlertIdSchema = t.String({ description: 'The identifier of the alert message.' })

export const NWSZoneIDSchema = t.String({
  pattern:
    '^(A[KLMNRSZ]|C[AOT]|D[CE]|F[LM]|G[AMU]|I[ADLN]|K[SY]|L[ACEHMOS]|M[ADEHINOPST]|N[CDEHJMVY]|O[HKR]|P[AHKMRSWZ]|S[CDL]|T[NX]|UT|V[AIT]|W[AIVY]|[HR]I)[CZ]\\d{3}$',
  description:
    'UGC identifier for a NWS forecast zone or county.\nThe first two letters will correspond to either a state code or marine area code (see #/components/schemas/StateTerritoryCode and #/components/schemas/MarineAreaCode for lists of valid letter combinations).\nThe third letter will be Z for public/fire zone or C for county.\n',
})

export const AlertStatusSchema = t.UnionEnum(['Actual', 'Exercise', 'System', 'Test', 'Draft'], {
  default: undefined,
})

export const AlertMessageTypeSchema = t.UnionEnum(['Alert', 'Update', 'Cancel', 'Ack', 'Error'], {
  default: undefined,
})

export const AlertSeveritySchema = t.UnionEnum(
  ['Extreme', 'Severe', 'Moderate', 'Minor', 'Unknown'],
  { default: undefined },
)

export const AlertCertaintySchema = t.UnionEnum(
  ['Observed', 'Likely', 'Possible', 'Unlikely', 'Unknown'],
  { default: undefined },
)

export const AlertUrgencySchema = t.UnionEnum(
  ['Immediate', 'Expected', 'Future', 'Past', 'Unknown'],
  { default: undefined },
)

export const AlertSchema = t.Object(
  {
    id: t.Optional(AlertIdSchema),
    areaDesc: t.Optional(
      t.String({ description: 'A textual description of the area affected by the alert.' }),
    ),
    geocode: t.Optional(
      t.Object(
        {
          UGC: t.Optional(
            t.Array(NWSZoneIDSchema, {
              description: 'A list of NWS public zone or county identifiers.',
            }),
          ),
          SAME: t.Optional(
            t.Array(t.String({ pattern: '^\\d{6}$' }), {
              description:
                'A list of SAME (Specific Area Message Encoding) codes for affected counties.',
            }),
          ),
        },
        { description: 'Lists of codes for NWS public zones and counties affected by the alert.' },
      ),
    ),
    affectedZones: t.Optional(
      t.Array(t.String({ format: 'uri' }), {
        description:
          'An array of API links for zones affected by the alert. This is an API-specific extension field and is not part of the CAP specification.\n',
      }),
    ),
    references: t.Optional(
      t.Array(
        t.Object({
          '@id': t.Optional(
            t.String({ format: 'uri', description: 'An API link to the prior alert.' }),
          ),
          identifier: t.Optional(AlertIdSchema),
          sender: t.Optional(t.String({ description: 'The sender of the prior alert.' })),
          sent: t.Optional(t.Date({ description: 'The time the prior alert was sent.' })),
        }),
        { description: 'A list of prior alerts that this alert updates or replaces.' },
      ),
    ),
    sent: t.Optional(t.Date({ description: 'The time of the origination of the alert message.' })),
    effective: t.Optional(
      t.Date({ description: 'The effective time of the information of the alert message.' }),
    ),
    onset: t.Optional(
      t.Union([
        t.Date({
          description:
            'The expected time of the beginning of the subject event of the alert message.',
        }),
        t.Null(),
      ]),
    ),
    expires: t.Optional(
      t.Date({ description: 'The expiry time of the information of the alert message.' }),
    ),
    ends: t.Optional(
      t.Union([
        t.Date({ description: 'The expected end time of the subject event of the alert message.' }),
        t.Null(),
      ]),
    ),
    status: t.Optional(AlertStatusSchema),
    messageType: t.Optional(AlertMessageTypeSchema),
    category: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'The code denoting the category of the subject event of the alert message.',
          default: undefined,
        },
      ),
    ),
    severity: t.Optional(AlertSeveritySchema),
    certainty: t.Optional(AlertCertaintySchema),
    urgency: t.Optional(AlertUrgencySchema),
    event: t.Optional(
      t.String({
        description: 'The text denoting the type of the subject event of the alert message.',
      }),
    ),
    sender: t.Optional(t.String({ description: 'Email address of the NWS webmaster.' })),
    senderName: t.Optional(
      t.String({ description: 'The text naming the originator of the alert message.' }),
    ),
    headline: t.Optional(
      t.Union([t.String({ description: 'The text headline of the alert message.' }), t.Null()]),
    ),
    description: t.Optional(
      t.String({ description: 'The text describing the subject event of the alert message.' }),
    ),
    instruction: t.Optional(
      t.Union([
        t.String({
          description:
            'The text describing the recommended action to be taken by recipients of the alert message.\n',
        }),
        t.Null(),
      ]),
    ),
    note: t.Optional(
      t.Union([
        t.String({
          description:
            'The text note accompanying the alert message. Per CAP spec, this should accompany alerts with a status of "Test".\n',
        }),
        t.Null(),
      ]),
    ),
    response: t.Optional(
      t.UnionEnum(
        [
          'Shelter',
          'Evacuate',
          'Prepare',
          'Execute',
          'Avoid',
          'Monitor',
          'Assess',
          'AllClear',
          'None',
        ],
        {
          description:
            'The code denoting the type of action recommended for the target audience.\nThis corresponds to responseType in the CAP specification.\n',
          default: undefined,
        },
      ),
    ),
    parameters: t.Optional(
      t.Record(t.String(), t.Array(t.Unknown()), {
        description:
          'System-specific additional parameters associated with the alert message.\nThe keys in this object correspond to parameter definitions in the NWS CAP specification.\n',
      }),
    ),
    scope: t.Optional(
      t.UnionEnum(['Public', 'Restricted', 'Private'], {
        description: 'The code denoting the intended distribution of the alert message.',
        default: undefined,
      }),
    ),
    code: t.Optional(
      t.String({ description: 'The code denoting the special handling of the alert message.' }),
    ),
    language: t.Optional(
      t.String({
        description: 'The code denoting the language of the info sub-element of the alert message.',
      }),
    ),
    web: t.Optional(
      t.String({
        description:
          'The identifier of the hyperlink associating additional information within the alert message.',
      }),
    ),
    eventCode: t.Optional(
      t.Record(t.String(), t.Array(t.Unknown()), {
        description:
          'System-specific code identifiying the event type of the alert message The keys in this object correspond to eventCode definitions in the NWS CAP specification.\n',
      }),
    ),
  },
  {
    description:
      'An object representing a public alert message.\nUnless otherwise noted, the fields in this object correspond to the National Weather Service CAP v1.2 specification, which extends the OASIS Common Alerting Protocol (CAP) v1.2 specification and USA Integrated Public Alert and Warning System (IPAWS) Profile v1.0. Refer to this documentation for more complete information.\nhttp://docs.oasis-open.org/emergency/cap/v1.2/CAP-v1.2-os.html http://docs.oasis-open.org/emergency/cap/v1.2/ipaws-profile/v1.0/cs01/cap-v1.2-ipaws-profile-cs01.html https://vlab.noaa.gov/web/nws-common-alerting-protocol/cap-documentation\n',
  },
)

export const ActiveAlertCollectionSchema = t.Object({
  title: t.Optional(t.String({ description: 'A title describing the alert collection' })),
  updated: t.Optional(
    t.Date({ description: 'The last time a change occurred to this collection' }),
  ),
})

export const PaginationInfoSchema = t.Object(
  { next: t.String({ format: 'uri', description: 'A link to the next page of records' }) },
  {
    additionalProperties: false,
    description: 'Links for retrieving more data from paged data sets',
  },
)

export const AlertCollectionSchema = t.Object({
  title: t.Optional(t.String({ description: 'A title describing the alert collection' })),
  updated: t.Optional(
    t.Date({ description: 'The last time a change occurred to this collection' }),
  ),
  pagination: t.Optional(PaginationInfoSchema),
})

export const JsonLdContextSchema = t.Union([t.Array(t.Unknown()), t.Object({})])

export const GeoJsonCoordinateSchema = t.Array(t.Number(), {
  minItems: 2,
  description:
    'A GeoJSON coordinate. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
})

export const GeoJsonBoundingBoxSchema = t.Array(t.Number(), {
  minItems: 4,
  description:
    'A GeoJSON bounding box. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
})

export const GeoJsonLineStringSchema = t.Array(GeoJsonCoordinateSchema, {
  minItems: 2,
  description:
    'A GeoJSON line string. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
})

export const GeoJsonPolygonSchema = t.Array(t.Array(GeoJsonCoordinateSchema, { minItems: 4 }), {
  description:
    'A GeoJSON polygon. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
})

export const GeoJsonGeometrySchema = t.Union(
  [
    t.Object(
      {
        type: t.Literal('Point'),
        coordinates: GeoJsonCoordinateSchema,
        bbox: t.Optional(GeoJsonBoundingBoxSchema),
      },
      { title: 'GeoJSON Point' },
    ),
    t.Object(
      {
        type: t.Literal('LineString'),
        coordinates: GeoJsonLineStringSchema,
        bbox: t.Optional(GeoJsonBoundingBoxSchema),
      },
      { title: 'GeoJSON LineString' },
    ),
    t.Object(
      {
        type: t.Literal('Polygon'),
        coordinates: GeoJsonPolygonSchema,
        bbox: t.Optional(GeoJsonBoundingBoxSchema),
      },
      { title: 'GeoJSON Polygon' },
    ),
    t.Object(
      {
        type: t.Literal('MultiPoint'),
        coordinates: t.Array(GeoJsonCoordinateSchema),
        bbox: t.Optional(GeoJsonBoundingBoxSchema),
      },
      { title: 'GeoJSON MultiPoint' },
    ),
    t.Object(
      {
        type: t.Literal('MultiLineString'),
        coordinates: t.Array(GeoJsonLineStringSchema),
        bbox: t.Optional(GeoJsonBoundingBoxSchema),
      },
      { title: 'GeoJSON MultiLineString' },
    ),
    t.Object(
      {
        type: t.Literal('MultiPolygon'),
        coordinates: t.Array(GeoJsonPolygonSchema),
        bbox: t.Optional(GeoJsonBoundingBoxSchema),
      },
      { title: 'GeoJSON MultiPolygon' },
    ),
    t.Null(),
  ],
  {
    description:
      'A GeoJSON geometry object. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
  },
)

export const GeoJsonFeatureSchema = t.Object(
  {
    '@context': t.Optional(JsonLdContextSchema),
    id: t.Optional(t.String({ format: 'uri' })),
    type: t.Literal('Feature'),
    geometry: GeoJsonGeometrySchema,
    properties: t.Object({}),
  },
  {
    additionalProperties: false,
    description:
      'A GeoJSON feature. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
  },
)

export const GeoJsonFeatureCollectionSchema = t.Object(
  {
    '@context': t.Optional(JsonLdContextSchema),
    type: t.Literal('FeatureCollection'),
    features: t.Array(GeoJsonFeatureSchema),
  },
  {
    description:
      'A GeoJSON feature collection. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
  },
)

export const ActiveAlertCollectionGeoJsonSchema = t.Intersect([
  GeoJsonFeatureCollectionSchema,
  t.Object({ features: t.Optional(t.Array(t.Object({ properties: t.Optional(AlertSchema) }))) }),
  ActiveAlertCollectionSchema,
])

export const AlertCollectionGeoJsonSchema = t.Intersect([
  GeoJsonFeatureCollectionSchema,
  t.Object({ features: t.Optional(t.Array(t.Object({ properties: t.Optional(AlertSchema) }))) }),
  AlertCollectionSchema,
])

export const ActiveAlertCollectionJsonLdSchema = t.Intersect([
  ActiveAlertCollectionSchema,
  t.Object({
    '@context': t.Optional(JsonLdContextSchema),
    '@graph': t.Optional(t.Array(AlertSchema)),
  }),
])

export const AlertCollectionJsonLdSchema = t.Intersect([
  AlertCollectionSchema,
  t.Object({
    '@context': t.Optional(JsonLdContextSchema),
    '@graph': t.Optional(t.Array(AlertSchema)),
  }),
])

export const AlertCapSchema = t.Object({})

export const AlertGeoJsonSchema = t.Intersect([
  GeoJsonFeatureSchema,
  t.Object({ properties: t.Optional(AlertSchema) }),
])

export const AlertJsonLdSchema = t.Object({ '@graph': t.Optional(t.Array(AlertSchema)) })

export const AlertXMLParameterSchema = t.Object({
  valueName: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const AlertAtomEntrySchema = t.Object(
  {
    id: t.Optional(t.String()),
    updated: t.Optional(t.String()),
    published: t.Optional(t.String()),
    author: t.Optional(t.Object({ name: t.Optional(t.String()) })),
    summary: t.Optional(t.String()),
    event: t.Optional(t.String()),
    sent: t.Optional(t.String()),
    effective: t.Optional(t.String()),
    expires: t.Optional(t.String()),
    status: t.Optional(t.String()),
    msgType: t.Optional(t.String()),
    category: t.Optional(t.String()),
    urgency: t.Optional(t.String()),
    severity: t.Optional(t.String()),
    certainty: t.Optional(t.String()),
    areaDesc: t.Optional(t.String()),
    polygon: t.Optional(t.String()),
    geocode: t.Optional(t.Array(AlertXMLParameterSchema)),
    parameter: t.Optional(t.Array(AlertXMLParameterSchema)),
  },
  { description: 'An alert entry in an Atom feed' },
)

export const AlertAtomFeedSchema = t.Object(
  {
    id: t.Optional(t.String()),
    generator: t.Optional(t.String()),
    updated: t.Optional(t.String()),
    author: t.Optional(t.Object({ name: t.Optional(t.String()) })),
    title: t.Optional(t.String()),
    entry: t.Optional(t.Array(AlertAtomEntrySchema)),
  },
  { description: 'An alert feed in Atom format' },
)

export const StateTerritoryCodeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const MarineAreaCodeSchema = t.UnionEnum(
  ['AM', 'AN', 'GM', 'LC', 'LE', 'LH', 'LM', 'LO', 'LS', 'PH', 'PK', 'PM', 'PS', 'PZ', 'SL'],
  {
    description:
      'Marine area code as defined in NWS Directive 10-302:\n* AM: Western North Atlantic Ocean and along U.S. East Coast south of Currituck Beach Light NC following the coastline into Gulf of Mexico to Ocean Reef FL including the Caribbean\n* AN: Western North Atlantic Ocean and along U.S. East Coast from Canadian border south to Currituck Beach Light NC\n* GM: Gulf of Mexico and along the U.S. Gulf Coast from the Mexican border to Ocean Reef FL\n* LC: Lake St. Clair\n* LE: Lake Erie\n* LH: Lake Huron\n* LM: Lake Michigan\n* LO: Lake Ontario\n* LS: Lake Superior\n* PH: Central Pacific Ocean including Hawaiian waters\n* PK: North Pacific Ocean near Alaska and along Alaska coastline including the Bering Sea and the Gulf of Alaska\n* PM: Western Pacific Ocean including Mariana Island waters\n* PS: South Central Pacific Ocean including American Samoa waters\n* PZ: Eastern North Pacific Ocean and along U.S. West Coast from Canadian border to Mexican border\n* SL: St. Lawrence River above St. Regis\n',
    default: undefined,
  },
)

export const AreaCodeSchema = t.Union([StateTerritoryCodeSchema, MarineAreaCodeSchema], {
  description: 'State/territory codes and marine area codes',
})

export const AstronomicalDataSchema = t.Object(
  {
    sunrise: t.Optional(
      t.Union([
        t.Date({
          description:
            "The timestamp of sunrise, defined as when the sun angle is 90°35' from vertical.\n",
        }),
        t.Null(),
      ]),
    ),
    sunset: t.Optional(
      t.Union([
        t.Date({
          description:
            "The timestamp of sunset, defined as when the sun angle is 90°35' from vertical.\n",
        }),
        t.Null(),
      ]),
    ),
    transit: t.Optional(
      t.Union([
        t.Date({ description: 'The timestamp when the sun reaches its zenith.\n' }),
        t.Null(),
      ]),
    ),
    civilTwilightBegin: t.Optional(
      t.Union([
        t.Date({
          description:
            'The timestamp of the onset of civil twilight, defined as when the sun angle is 96° from vertical. This is the beginning of civil dawn and lasts until sunrise.\n',
        }),
        t.Null(),
      ]),
    ),
    civilTwilightEnd: t.Optional(
      t.Union([
        t.Date({
          description:
            'The timestamp of the end of civil twilight, defined as when the sun angle is 96° from vertical. This is the end of civil dusk, which begins at sunset.\n',
        }),
        t.Null(),
      ]),
    ),
    nauticalTwilightBegin: t.Optional(
      t.Union([
        t.Date({
          description:
            'The timestamp of the onset of nautical twilight, defined as when the sun angle is 102° from vertical. This is the beginning of nautical dawn and lasts until the civil dawn.\n',
        }),
        t.Null(),
      ]),
    ),
    nauticalTwilightEnd: t.Optional(
      t.Union([
        t.Date({
          description:
            'The timestamp of the end of nautical twilight, defined as when the sun angle is 102° from vertical. This is the end of nautical dusk, which begins at the end of civil twilight.\n',
        }),
        t.Null(),
      ]),
    ),
    astronomicalTwilightBegin: t.Optional(
      t.Union([
        t.Date({
          description:
            'The timestamp of the onset of astronomical twilight, defined as when the sun angle is 108° from vertical. This is the beginning of astronomical dawn and lasts until the nautical dawn.\n',
        }),
        t.Null(),
      ]),
    ),
    astronomicalTwilightEnd: t.Optional(
      t.Union([
        t.Date({
          description:
            'The timestamp of the end of astronomical twilight, defined as when the sun angle is 108° from vertical. This is the end of astronomical dusk, which begins at the end of nautical twilight.\n',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'An object representing sunrise, sunset, and twilight information for a location.\n',
  },
)

export const ATSUIdentifierSchema = t.String({
  pattern: '^[A-Z]{3,4}$',
  description: 'ATSU Identifier',
})

export const BinaryFileSchema = t.File()

export const NWSCenterWeatherServiceUnitIdSchema = t.UnionEnum(
  [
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
  ],
  {
    description: 'Three-letter identifier for a Center Weather Service Unit (CWSU).',
    default: undefined,
  },
)

export const CenterWeatherAdvisorySchema = t.Object(
  {
    id: t.Optional(t.String()),
    issueTime: t.Optional(t.Date()),
    cwsu: t.Optional(NWSCenterWeatherServiceUnitIdSchema),
    sequence: t.Optional(t.Integer({ minimum: 101, maximum: 9007199254740991 })),
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    observedProperty: t.Optional(t.String()),
    text: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const CenterWeatherAdvisoryCollectionGeoJsonSchema = t.Intersect([
  GeoJsonFeatureCollectionSchema,
  t.Object({
    features: t.Optional(
      t.Array(t.Object({ properties: t.Optional(CenterWeatherAdvisorySchema) })),
    ),
  }),
])

export const CenterWeatherAdvisoryGeoJsonSchema = t.Intersect([
  GeoJsonFeatureSchema,
  t.Object({ properties: t.Optional(CenterWeatherAdvisorySchema) }),
])

export const OfficeSchema = t.Object(
  {
    '@context': t.Optional(JsonLdContextSchema),
    '@type': t.Optional(t.Literal('GovernmentOrganization')),
    '@id': t.Optional(t.String({ format: 'uri' })),
    id: t.Optional(t.String()),
    name: t.Optional(t.String()),
    address: t.Optional(
      t.Object(
        {
          '@type': t.Optional(t.Literal('PostalAddress')),
          streetAddress: t.Optional(t.String()),
          addressLocality: t.Optional(t.String()),
          addressRegion: t.Optional(t.String()),
          postalCode: t.Optional(t.String()),
        },
        { additionalProperties: false },
      ),
    ),
    telephone: t.Optional(t.String()),
    faxNumber: t.Optional(t.String()),
    email: t.Optional(t.String()),
    sameAs: t.Optional(t.String({ format: 'uri' })),
    nwsRegion: t.Optional(t.String()),
    parentOrganization: t.Optional(t.String({ format: 'uri' })),
    responsibleCounties: t.Optional(t.Array(t.String({ format: 'uri' }))),
    responsibleForecastZones: t.Optional(t.Array(t.String({ format: 'uri' }))),
    responsibleFireZones: t.Optional(t.Array(t.String({ format: 'uri' }))),
    approvedObservationStations: t.Optional(t.Array(t.String({ format: 'uri' }))),
  },
  { additionalProperties: false },
)

export const CenterWeatherServiceUnitJsonLdSchema = OfficeSchema

export const DateSchema = t.Date({ description: 'Date (in YYYY-MM-DD format).' })

export const GeometryStringSchema = t.Union([
  t.String({ description: 'A geometry represented in Well-Known Text (WKT) format.' }),
  t.Null(),
])

export const ISO8601IntervalSchema = t.Union(
  [
    t.String({
      pattern:
        '^(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(Z|[+-]\\d{2}:?\\d{2}?)|NOW)\\/(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(Z|[+-]\\d{2}:?\\d{2}?)|NOW)$',
      examples: ['2007-03-01T13:00:00Z/2008-05-11T15:30:00Z'],
    }),
    t.String({
      pattern:
        '^(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(Z|[+-]\\d{2}:?\\d{2}?)|NOW)\\/P(\\d+Y)?(\\d+M)?(\\d+D)?(T(\\d+H)?(\\d+M)?(\\d+S)?)?$',
      examples: ['2007-03-01T13:00:00Z/P1Y2M10DT2H30M'],
    }),
    t.String({
      pattern:
        '^P(\\d+Y)?(\\d+M)?(\\d+D)?(T(\\d+H)?(\\d+M)?(\\d+S)?)?\\/(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(Z|[+-]\\d{2}:?\\d{2}?)|NOW)$',
      examples: ['P1Y2M10DT2H30M/2008-05-11T15:30:00Z'],
    }),
  ],
  {
    description:
      'A time interval in ISO 8601 format. This can be one of:\n\n    1. Start and end time\n    2. Start time and duration\n    3. Duration and end time\nThe string "NOW" can also be used in place of a start/end time.\n',
  },
)

export const UnitOfMeasureSchema = t.String({
  pattern: '^((wmo|uc|wmoUnit|nwsUnit):)?.*$',
  description:
    'A string denoting a unit of measure, expressed in the format "{unit}" or "{namespace}:{unit}".\nUnits with the namespace "wmo" or "wmoUnit" are defined in the World Meteorological Organization Codes Registry at http://codes.wmo.int/common/unit and should be canonically resolvable to http://codes.wmo.int/common/unit/{unit}.\nUnits with the namespace "nwsUnit" are currently custom and do not align to any standard.\nUnits with no namespace or the namespace "uc" are compliant with the Unified Code for Units of Measure syntax defined at https://unitsofmeasure.org/. This also aligns with recent versions of the Geographic Markup Language (GML) standard, the IWXXM standard, and OGC Observations and Measurements v2.0 (ISO/DIS 19156).\nNamespaced units are considered deprecated. We will be aligning API to use the same standards as GML/IWXXM in the future.\n',
})

export const QuantitativeValueSchema = t.Object(
  {
    value: t.Optional(t.Union([t.Number({ description: 'A measured value' }), t.Null()])),
    maxValue: t.Optional(
      t.Number({ description: 'The maximum value of a range of measured values' }),
    ),
    minValue: t.Optional(
      t.Number({ description: 'The minimum value of a range of measured values' }),
    ),
    unitCode: t.Optional(UnitOfMeasureSchema),
    qualityControl: t.Optional(
      t.UnionEnum(['Z', 'C', 'S', 'V', 'X', 'Q', 'G', 'B', 'T'], {
        description:
          'For values in observation records, the quality control flag from the MADIS system. The definitions of these flags can be found at https://madis.ncep.noaa.gov/madis_sfc_qc_notes.shtml\n',
        default: undefined,
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue\n',
  },
)

export const GridpointQuantitativeValueLayerSchema = t.Object(
  {
    uom: t.Optional(UnitOfMeasureSchema),
    values: t.Array(
      t.Object(
        { validTime: ISO8601IntervalSchema, value: t.Union([t.Number(), t.Null()]) },
        { additionalProperties: false },
      ),
    ),
  },
  {
    description:
      'A gridpoint layer consisting of quantitative values (numeric values with associated units of measure).\n',
  },
)

export const GridpointSchema = t.Object(
  {
    '@context': t.Optional(JsonLdContextSchema),
    geometry: t.Optional(GeometryStringSchema),
    '@id': t.Optional(t.String({ format: 'uri' })),
    '@type': t.Optional(t.Literal('wx:Gridpoint')),
    updateTime: t.Optional(t.Date()),
    validTimes: t.Optional(ISO8601IntervalSchema),
    elevation: t.Optional(QuantitativeValueSchema),
    forecastOffice: t.Optional(t.String({ format: 'uri' })),
    gridId: t.Optional(t.String()),
    gridX: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    gridY: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    weather: t.Optional(
      t.Object({
        values: t.Array(
          t.Object(
            {
              validTime: ISO8601IntervalSchema,
              value: t.Array(
                t.Object(
                  {
                    coverage: t.Union([
                      t.UnionEnum(
                        [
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
                        ],
                        { default: undefined },
                      ),
                      t.Null(),
                    ]),
                    weather: t.Union([
                      t.UnionEnum(
                        [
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
                        ],
                        { default: undefined },
                      ),
                      t.Null(),
                    ]),
                    intensity: t.Union([
                      t.UnionEnum(['very_light', 'light', 'moderate', 'heavy'], {
                        default: undefined,
                      }),
                      t.Null(),
                    ]),
                    visibility: QuantitativeValueSchema,
                    attributes: t.Array(
                      t.UnionEnum(
                        [
                          'damaging_wind',
                          'dry_thunderstorms',
                          'flooding',
                          'gusty_wind',
                          'heavy_rain',
                          'large_hail',
                          'small_hail',
                          'tornadoes',
                        ],
                        { default: undefined },
                      ),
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
    hazards: t.Optional(
      t.Object({
        values: t.Array(
          t.Object(
            {
              validTime: ISO8601IntervalSchema,
              value: t.Array(
                t.Object(
                  {
                    phenomenon: t.String({
                      pattern: '^\\w{2}$',
                      description:
                        'Hazard code. This value will correspond to a P-VTEC phenomenon code as defined in NWS Directive 10-1703.\n',
                    }),
                    significance: t.String({
                      pattern: '^\\w$',
                      description:
                        'Significance code. This value will correspond to a P-VTEC significance code as defined in NWS Directive 10-1703.\nThis will most frequently be "A" for a watch or "Y" for an advisory.\n',
                    }),
                    event_number: t.Union([
                      t.Integer({
                        maximum: 9007199254740991,
                        description:
                          'Event number. If this hazard refers to a national or regional center product (such as a Storm Prediction Center convective watch), this value will be the sequence number of that product.\n',
                      }),
                      t.Null(),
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
    additionalProperties: GridpointQuantitativeValueLayerSchema,
    description:
      'Raw forecast data for a 2.5km grid square.\nThis is a list of all potential data layers that may appear. Some layers may not be present in all areas.\n* temperature\n* dewpoint\n* maxTemperature\n* minTemperature\n* relativeHumidity\n* apparentTemperature\n* heatIndex\n* windChill\n* wetBulbGlobeTemperature\n* skyCover\n* windDirection\n* windSpeed\n* windGust\n* weather\n* hazards: Watch and advisory products in effect\n* heatRisk\n* probabilityOfPrecipitation\n* quantitativePrecipitation\n* iceAccumulation\n* snowfallAmount\n* snowLevel\n* ceilingHeight\n* visibility\n* transportWindSpeed\n* transportWindDirection\n* mixingHeight\n* hainesIndex\n* lightningActivityLevel\n* twentyFootWindSpeed\n* twentyFootWindDirection\n* waveHeight\n* wavePeriod\n* waveDirection\n* primarySwellHeight\n* primarySwellDirection\n* secondarySwellHeight\n* secondarySwellDirection\n* wavePeriod2\n* windWaveHeight\n* dispersionIndex\n* pressure: Barometric pressure\n* probabilityOfTropicalStormWinds\n* probabilityOfHurricaneWinds\n* potentialOf15mphWinds\n* potentialOf25mphWinds\n* potentialOf35mphWinds\n* potentialOf45mphWinds\n* potentialOf20mphWindGusts\n* potentialOf30mphWindGusts\n* potentialOf40mphWindGusts\n* potentialOf50mphWindGusts\n* potentialOf60mphWindGusts\n* grasslandFireDangerIndex\n* probabilityOfThunder\n* davisStabilityIndex\n* atmosphericDispersionIndex\n* lowVisibilityOccurrenceRiskIndex\n* stability\n* redFlagThreatIndex\n',
  },
)

export const GridpointGeoJsonSchema = t.Intersect([
  GeoJsonFeatureSchema,
  t.Object({ properties: t.Optional(GridpointSchema) }),
])

export const GridpointJsonLdSchema = GridpointSchema

export const GridpointForecastUnitsSchema = t.UnionEnum(['us', 'si'], {
  description: 'Denotes the units used in the textual portions of the forecast.',
  default: 'us',
})

export const Gridpoint12hForecastPeriodSchema = t.Object(
  {
    number: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Sequential period number.',
      }),
    ),
    name: t.Optional(
      t.String({
        examples: ['Tuesday Night'],
        description:
          'A textual identifier for the period. This value will not be present for hourly forecasts.\n',
      }),
    ),
    startTime: t.Optional(
      t.Date({ description: 'The starting time that this forecast period is valid for.' }),
    ),
    endTime: t.Optional(
      t.Date({ description: 'The ending time that this forecast period is valid for.' }),
    ),
    isDaytime: t.Optional(
      t.Boolean({ description: 'Indicates whether this period is daytime or nighttime.' }),
    ),
    temperature: t.Optional(
      t.Union([QuantitativeValueSchema, t.Integer({ maximum: 9007199254740991 })], {
        description:
          'High/low temperature for the period, depending on whether the period is day or night.\nThis property as an integer value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.\n',
      }),
    ),
    temperatureUnit: t.Optional(
      t.UnionEnum(['F', 'C'], {
        description:
          'The unit of the temperature value (Fahrenheit or Celsius).\nThis property is deprecated. Future versions will indicate the unit within the quantitative value object for the temperature property. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.\n',
        deprecated: true,
        default: undefined,
      }),
    ),
    temperatureTrend: t.Optional(
      t.Union([
        t.UnionEnum(['rising', 'falling'], {
          description:
            'If not null, indicates a non-diurnal temperature trend for the period (either rising temperature overnight, or falling temperature during the day)\n',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    probabilityOfPrecipitation: t.Optional(QuantitativeValueSchema),
    windSpeed: t.Optional(
      t.Union([QuantitativeValueSchema, t.String()], {
        description:
          'Wind speed for the period.\nThis property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.\n',
      }),
    ),
    windGust: t.Optional(
      t.Union([QuantitativeValueSchema, t.String(), t.Null()], {
        description:
          'Peak wind gust for the period.\nThis property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.\n',
      }),
    ),
    windDirection: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The prevailing direction of the wind for the period, using a 16-point compass.',
          default: undefined,
        },
      ),
    ),
    icon: t.Optional(
      t.String({
        format: 'uri',
        description: 'A link to an icon representing the forecast summary.',
        deprecated: true,
      }),
    ),
    shortForecast: t.Optional(
      t.String({ description: 'A brief textual forecast summary for the period.' }),
    ),
    detailedForecast: t.Optional(
      t.String({ description: 'A detailed textual forecast for the period.' }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'An object containing forecast information for a specific time period (generally 12-hour or 1-hour).\n',
  },
)

export const Gridpoint12hForecastSchema = t.Object(
  {
    '@context': t.Optional(JsonLdContextSchema),
    geometry: t.Optional(GeometryStringSchema),
    units: t.Optional(GridpointForecastUnitsSchema),
    forecastGenerator: t.Optional(
      t.String({
        description:
          'The internal generator class used to create the forecast text (used for NWS debugging).',
      }),
    ),
    generatedAt: t.Optional(t.Date({ description: 'The time this forecast data was generated.' })),
    updateTime: t.Optional(
      t.Date({ description: 'The last update time of the data this forecast was generated from.' }),
    ),
    validTimes: t.Optional(ISO8601IntervalSchema),
    elevation: t.Optional(QuantitativeValueSchema),
    periods: t.Optional(
      t.Array(Gridpoint12hForecastPeriodSchema, { description: 'An array of forecast periods.' }),
    ),
  },
  { additionalProperties: false, description: 'A multi-day forecast for a 2.5km grid square.' },
)

export const GridpointHourlyForecastPeriodSchema = t.Object(
  {
    number: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Sequential period number.',
      }),
    ),
    name: t.Optional(
      t.String({
        examples: ['Tuesday Night'],
        description:
          'A textual identifier for the period. This value will not be present for hourly forecasts.\n',
      }),
    ),
    startTime: t.Optional(
      t.Date({ description: 'The starting time that this forecast period is valid for.' }),
    ),
    endTime: t.Optional(
      t.Date({ description: 'The ending time that this forecast period is valid for.' }),
    ),
    isDaytime: t.Optional(
      t.Boolean({ description: 'Indicates whether this period is daytime or nighttime.' }),
    ),
    temperature: t.Optional(
      t.Union([QuantitativeValueSchema, t.Integer({ maximum: 9007199254740991 })], {
        description:
          'High/low temperature for the period, depending on whether the period is day or night.\nThis property as an integer value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.\n',
      }),
    ),
    temperatureUnit: t.Optional(
      t.UnionEnum(['F', 'C'], {
        description:
          'The unit of the temperature value (Fahrenheit or Celsius).\nThis property is deprecated. Future versions will indicate the unit within the quantitative value object for the temperature property. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.\n',
        deprecated: true,
        default: undefined,
      }),
    ),
    temperatureTrend: t.Optional(
      t.Union([
        t.UnionEnum(['rising', 'falling'], {
          description:
            'If not null, indicates a non-diurnal temperature trend for the period (either rising temperature overnight, or falling temperature during the day)\n',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    probabilityOfPrecipitation: t.Optional(QuantitativeValueSchema),
    dewpoint: t.Optional(QuantitativeValueSchema),
    relativeHumidity: t.Optional(QuantitativeValueSchema),
    windSpeed: t.Optional(
      t.Union([QuantitativeValueSchema, t.String()], {
        description:
          'Wind speed for the period.\nThis property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.\n',
      }),
    ),
    windGust: t.Optional(
      t.Union([QuantitativeValueSchema, t.String(), t.Null()], {
        description:
          'Peak wind gust for the period.\nThis property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.\n',
      }),
    ),
    windDirection: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The prevailing direction of the wind for the period, using a 16-point compass.',
          default: undefined,
        },
      ),
    ),
    icon: t.Optional(
      t.String({
        format: 'uri',
        description: 'A link to an icon representing the forecast summary.',
        deprecated: true,
      }),
    ),
    shortForecast: t.Optional(
      t.String({ description: 'A brief textual forecast summary for the period.' }),
    ),
    detailedForecast: t.Optional(
      t.String({ description: 'A detailed textual forecast for the period.' }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'An object containing forecast information for a specific time period (generally 12-hour or 1-hour).\n',
  },
)

export const GridpointHourlyForecastSchema = t.Object(
  {
    '@context': t.Optional(JsonLdContextSchema),
    geometry: t.Optional(GeometryStringSchema),
    units: t.Optional(GridpointForecastUnitsSchema),
    forecastGenerator: t.Optional(
      t.String({
        description:
          'The internal generator class used to create the forecast text (used for NWS debugging).',
      }),
    ),
    generatedAt: t.Optional(t.Date({ description: 'The time this forecast data was generated.' })),
    updateTime: t.Optional(
      t.Date({ description: 'The last update time of the data this forecast was generated from.' }),
    ),
    validTimes: t.Optional(ISO8601IntervalSchema),
    elevation: t.Optional(QuantitativeValueSchema),
    periods: t.Optional(
      t.Array(GridpointHourlyForecastPeriodSchema, {
        description: 'An array of forecast periods.',
      }),
    ),
  },
  { additionalProperties: false, description: 'An hourly forecast for a 2.5km grid square.' },
)

export const Gridpoint12hForecastGeoJsonSchema = t.Intersect([
  GeoJsonFeatureSchema,
  t.Object({ properties: t.Optional(Gridpoint12hForecastSchema) }),
])

export const GridpointHourlyForecastGeoJsonSchema = t.Intersect([
  GeoJsonFeatureSchema,
  t.Object({ properties: t.Optional(GridpointHourlyForecastSchema) }),
])

export const Gridpoint12hForecastJsonLdSchema = t.Intersect([
  Gridpoint12hForecastSchema,
  t.Object({ '@context': JsonLdContextSchema, geometry: GeometryStringSchema }),
])

export const GridpointHourlyForecastJsonLdSchema = t.Intersect([
  GridpointHourlyForecastSchema,
  t.Object({ '@context': JsonLdContextSchema, geometry: GeometryStringSchema }),
])

export const ISO8601DurationSchema = t.String({
  pattern: '^P(\\d+Y)?(\\d+M)?(\\d+D)?(T(\\d+H)?(\\d+M)?(\\d+S)?)?$',
  examples: ['P2DT12H'],
  description: 'A time duration in ISO 8601 format.',
})

export const LandRegionCodeSchema = t.UnionEnum(['AR', 'CR', 'ER', 'PR', 'SR', 'WR'], {
  description:
    'Land region code. These correspond to the six NWS regional headquarters:\n* AR: Alaska Region\n* CR: Central Region\n* ER: Eastern Region\n* PR: Pacific Region\n* SR: Southern Region\n* WR: Western Region\n',
  default: undefined,
})

export const MarineRegionCodeSchema = t.UnionEnum(['AL', 'AT', 'GL', 'GM', 'PA', 'PI'], {
  description:
    'Marine region code. These are groups of marine areas combined.\n* AL: Alaska waters (PK)\n* AT: Atlantic Ocean (AM, AN)\n* GL: Great Lakes (LC, LE, LH, LM, LO, LS, SL)\n* GM: Gulf of Mexico (GM)\n* PA: Eastern Pacific Ocean and U.S. West Coast (PZ)\n* PI: Central and Western Pacific (PH, PM, PS)\n',
  default: undefined,
})

export const MetarPhenomenonSchema = t.Object(
  {
    intensity: t.Union([t.UnionEnum(['light', 'heavy'], { default: undefined }), t.Null()]),
    modifier: t.Union([
      t.UnionEnum(
        ['patches', 'blowing', 'low_drifting', 'freezing', 'shallow', 'partial', 'showers'],
        { default: undefined },
      ),
      t.Null(),
    ]),
    weather: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    rawString: t.String(),
    inVicinity: t.Optional(t.Boolean()),
  },
  {
    additionalProperties: false,
    description: 'An object representing a decoded METAR phenomenon string.',
  },
)

export const MetarSkyCoverageSchema = t.UnionEnum(
  ['OVC', 'BKN', 'SCT', 'FEW', 'SKC', 'CLR', 'VV'],
  { default: undefined },
)

export const NWSConnectDocumentMetadataSchema = t.Object(
  {
    id: t.Optional(t.String({ format: 'uuid' })),
    startTime: t.Optional(
      t.Date({ description: 'The time when the document becomes active. ISO8601 datetime.' }),
    ),
    endTime: t.Optional(
      t.Date({ description: 'The time when the document becomes inactive. ISO8601 datetime.' }),
    ),
    updateTime: t.Optional(
      t.Date({ description: 'When the document was last updated. ISO8601 datetime.' }),
    ),
    title: t.Optional(t.String({ maxLength: 50, description: 'A short title.' })),
    description: t.Optional(t.String({ description: 'A longer description and/or caption.' })),
    priority: t.Optional(
      t.Boolean({ description: 'An indicator that a weather story should be emphasized.' }),
    ),
    download: t.Optional(
      t.String({
        format: 'uri',
        description: 'The URL of the media content for the weather story.',
      }),
    ),
  },
  { description: 'Metadata for an NWS Connect document.' },
)

export const NWSForecastOfficeIdSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Three-letter identifier for a NWS office.', default: undefined },
)

export const NWSNationalHQIdSchema = t.Literal('NWS', {
  description: 'Three-letter identifier for NWS National HQ.',
})

export const NWSRegionalHQIdSchema = t.UnionEnum(['ARH', 'CRH', 'ERH', 'PRH', 'SRH', 'WRH'], {
  description: 'Three-letter identifier for a NWS Regional HQ.',
  default: undefined,
})

export const NWSOfficeIdSchema = t.Union([
  NWSForecastOfficeIdSchema,
  NWSRegionalHQIdSchema,
  NWSNationalHQIdSchema,
])

export const NWSZoneTypeSchema = t.UnionEnum(
  ['land', 'marine', 'forecast', 'public', 'coastal', 'offshore', 'fire', 'county'],
  { default: undefined },
)

export const ObservationSchema = t.Object(
  {
    '@context': t.Optional(JsonLdContextSchema),
    geometry: t.Optional(GeometryStringSchema),
    '@id': t.Optional(t.String({ format: 'uri' })),
    '@type': t.Optional(t.Literal('wx:ObservationStation')),
    elevation: t.Optional(QuantitativeValueSchema),
    station: t.Optional(t.String({ format: 'uri' })),
    stationId: t.Optional(t.String()),
    stationName: t.Optional(t.String()),
    timestamp: t.Optional(t.Date()),
    rawMessage: t.Optional(t.String()),
    textDescription: t.Optional(t.String()),
    icon: t.Optional(t.Union([t.String({ format: 'uri', deprecated: true }), t.Null()])),
    presentWeather: t.Optional(t.Array(MetarPhenomenonSchema)),
    temperature: t.Optional(QuantitativeValueSchema),
    dewpoint: t.Optional(QuantitativeValueSchema),
    windDirection: t.Optional(QuantitativeValueSchema),
    windSpeed: t.Optional(QuantitativeValueSchema),
    windGust: t.Optional(QuantitativeValueSchema),
    barometricPressure: t.Optional(QuantitativeValueSchema),
    seaLevelPressure: t.Optional(QuantitativeValueSchema),
    visibility: t.Optional(QuantitativeValueSchema),
    maxTemperatureLast24Hours: t.Optional(QuantitativeValueSchema),
    minTemperatureLast24Hours: t.Optional(QuantitativeValueSchema),
    precipitationLastHour: t.Optional(QuantitativeValueSchema),
    precipitationLast3Hours: t.Optional(QuantitativeValueSchema),
    precipitationLast6Hours: t.Optional(QuantitativeValueSchema),
    relativeHumidity: t.Optional(QuantitativeValueSchema),
    windChill: t.Optional(QuantitativeValueSchema),
    heatIndex: t.Optional(QuantitativeValueSchema),
    cloudLayers: t.Optional(
      t.Union([
        t.Array(
          t.Object(
            { base: QuantitativeValueSchema, amount: MetarSkyCoverageSchema },
            { additionalProperties: false },
          ),
        ),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ObservationGeoJsonSchema = t.Intersect([
  GeoJsonFeatureSchema,
  t.Object({ properties: t.Optional(ObservationSchema) }),
])

export const ObservationJsonLdSchema = ObservationSchema

export const ObservationCollectionGeoJsonSchema = t.Intersect([
  GeoJsonFeatureCollectionSchema,
  t.Object({
    features: t.Optional(t.Array(t.Object({ properties: t.Optional(ObservationSchema) }))),
    pagination: t.Optional(PaginationInfoSchema),
  }),
])

export const ObservationCollectionJsonLdSchema = t.Object(
  {
    '@context': t.Optional(JsonLdContextSchema),
    '@graph': t.Optional(t.Array(ObservationSchema)),
    pagination: t.Optional(PaginationInfoSchema),
  },
  { additionalProperties: false },
)

export const ObservationStationSchema = t.Object(
  {
    '@context': t.Optional(JsonLdContextSchema),
    geometry: t.Optional(GeometryStringSchema),
    '@id': t.Optional(t.String({ format: 'uri' })),
    '@type': t.Optional(t.Literal('wx:ObservationStation')),
    elevation: t.Optional(QuantitativeValueSchema),
    stationIdentifier: t.Optional(t.String()),
    name: t.Optional(t.String()),
    timeZone: t.Optional(t.String()),
    provider: t.Optional(
      t.String({
        description: 'The data provider for this station. E.g., "ASOS," "MesoWest," etc.',
      }),
    ),
    subProvider: t.Optional(
      t.String({ description: 'The sub-provider of for this station. E.g., "FAA," "DOT," etc.' }),
    ),
    forecast: t.Optional(
      t.String({
        format: 'uri',
        description: 'A link to the NWS public forecast zone containing this station.',
      }),
    ),
    county: t.Optional(
      t.String({
        format: 'uri',
        description: 'A link to the NWS county zone containing this station.',
      }),
    ),
    fireWeatherZone: t.Optional(
      t.String({
        format: 'uri',
        description: 'A link to the NWS fire weather forecast zone containing this station.',
      }),
    ),
    distance: t.Optional(QuantitativeValueSchema),
    bearing: t.Optional(QuantitativeValueSchema),
  },
  { additionalProperties: false },
)

export const ObservationStationGeoJsonSchema = t.Intersect([
  GeoJsonFeatureSchema,
  t.Object({ properties: t.Optional(ObservationStationSchema) }),
])

export const ObservationStationJsonLdSchema = t.Intersect([
  ObservationStationSchema,
  t.Object({ '@context': JsonLdContextSchema, geometry: GeometryStringSchema }),
])

export const ObservationStationCollectionGeoJsonSchema = t.Intersect([
  GeoJsonFeatureCollectionSchema,
  t.Object({
    features: t.Optional(t.Array(t.Object({ properties: t.Optional(ObservationStationSchema) }))),
    observationStations: t.Optional(t.Array(t.String({ format: 'uri' }))),
    pagination: t.Optional(PaginationInfoSchema),
  }),
])

export const ObservationStationCollectionJsonLdSchema = t.Object(
  {
    '@context': t.Optional(JsonLdContextSchema),
    '@graph': t.Optional(t.Array(ObservationStationSchema)),
    observationStations: t.Optional(t.Array(t.String({ format: 'uri' }))),
    pagination: t.Optional(PaginationInfoSchema),
  },
  { additionalProperties: false },
)

export const OfficeBriefingSchema = NWSConnectDocumentMetadataSchema

export const OfficeHeadlineSchema = t.Object({
  '@context': t.Optional(JsonLdContextSchema),
  '@id': t.Optional(t.String({ format: 'uri' })),
  id: t.Optional(t.String()),
  office: t.Optional(t.String({ format: 'uri' })),
  important: t.Optional(t.Boolean()),
  issuanceTime: t.Optional(t.Date()),
  link: t.Optional(t.String({ format: 'uri' })),
  name: t.Optional(t.String()),
  title: t.Optional(t.String()),
  summary: t.Optional(t.Union([t.String(), t.Null()])),
  content: t.Optional(t.String()),
})

export const OfficeHeadlineCollectionSchema = t.Object(
  { '@context': JsonLdContextSchema, '@graph': t.Array(OfficeHeadlineSchema) },
  { additionalProperties: false },
)

export const OfficeWeatherStorySchema = t.Intersect([
  NWSConnectDocumentMetadataSchema,
  t.Object({
    altText: t.Optional(
      t.String({
        description:
          'Alternative text description of the content of the image for assistive technology.',
      }),
    ),
    order: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 7,
        description:
          'The order in which a weather story should be displayed. Unique for each object.',
      }),
    ),
  }),
])

export const OfficeWeatherStoryCollectionSchema = t.Array(OfficeWeatherStorySchema)

export const RelativeLocationSchema = t.Object({
  city: t.Optional(t.String()),
  state: t.Optional(t.String()),
  distance: t.Optional(QuantitativeValueSchema),
  bearing: t.Optional(QuantitativeValueSchema),
})

export const RelativeLocationGeoJsonSchema = t.Intersect([
  GeoJsonFeatureSchema,
  t.Object({ properties: t.Optional(RelativeLocationSchema) }),
])

export const RelativeLocationJsonLdSchema = t.Intersect([
  RelativeLocationSchema,
  t.Object({ geometry: GeometryStringSchema }),
])

export const PointSchema = t.Object({
  '@context': t.Optional(JsonLdContextSchema),
  geometry: t.Optional(GeometryStringSchema),
  '@id': t.Optional(t.String({ format: 'uri' })),
  '@type': t.Optional(t.Literal('wx:Point')),
  cwa: t.Optional(NWSForecastOfficeIdSchema),
  type: t.Optional(
    t.UnionEnum(['land', 'marine'], {
      description: 'Whether the specific point is on land or marine',
      default: undefined,
    }),
  ),
  forecastOffice: t.Optional(t.String({ format: 'uri' })),
  gridId: t.Optional(NWSForecastOfficeIdSchema),
  gridX: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  gridY: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  forecast: t.Optional(t.String({ format: 'uri' })),
  forecastHourly: t.Optional(t.String({ format: 'uri' })),
  forecastGridData: t.Optional(t.String({ format: 'uri' })),
  observationStations: t.Optional(t.String({ format: 'uri' })),
  relativeLocation: t.Optional(
    t.Union([RelativeLocationGeoJsonSchema, RelativeLocationJsonLdSchema]),
  ),
  forecastZone: t.Optional(t.String({ format: 'uri' })),
  county: t.Optional(t.String({ format: 'uri' })),
  fireWeatherZone: t.Optional(t.String({ format: 'uri' })),
  timeZone: t.Optional(t.String()),
  radarStation: t.Optional(t.String()),
  astronomicalData: t.Optional(AstronomicalDataSchema),
  nwr: t.Optional(
    t.Object(
      {
        transmitter: t.Optional(
          t.Union([t.String({ description: 'Transmitter callsign' }), t.Null()]),
        ),
        sameCode: t.Optional(t.String({ description: "The SAME code of this point's county" })),
        areaBroadcast: t.Optional(
          t.Union([
            t.String({
              format: 'uri',
              description: 'A link to the area NWR broadcast from this transmitter',
            }),
            t.Null(),
          ]),
        ),
        pointBroadcast: t.Optional(
          t.Union([
            t.String({
              format: 'uri',
              description: 'A link to the local NWR broadcast for this point',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'NOAA Weather Radio metadata for this point' },
    ),
  ),
})

export const PointGeoJsonSchema = t.Intersect([
  GeoJsonFeatureSchema,
  t.Object({ properties: t.Optional(PointSchema) }),
])

export const PointJsonLdSchema = t.Intersect([
  PointSchema,
  t.Object({ '@context': JsonLdContextSchema, geometry: GeometryStringSchema }),
])

export const PointStringSchema = t.String({
  pattern: '^(-?\\d+(?:\\.\\d+)?),(-?\\d+(?:\\.\\d+)?)$',
})

export const ProblemDetailSchema = t.Object(
  {
    type: t.String({
      format: 'uri',
      examples: ['urn:noaa:nws:api:UnexpectedProblem'],
      description:
        'A URI reference (RFC 3986) that identifies the problem type. This is only an identifier and is not necessarily a resolvable URL.\n',
      default: 'about:blank',
    }),
    title: t.String({
      examples: ['Unexpected Problem'],
      description: 'A short, human-readable summary of the problem type.',
    }),
    status: t.Number({
      minimum: 100,
      maximum: 999,
      examples: [500],
      description:
        'The HTTP status code (RFC 7231, Section 6) generated by the origin server for this occurrence of the problem.\n',
    }),
    detail: t.String({
      examples: ['An unexpected problem has occurred.'],
      description: 'A human-readable explanation specific to this occurrence of the problem.',
    }),
    instance: t.String({
      format: 'uri',
      examples: ['urn:noaa:nws:api:request:493c3a1d-f87e-407f-ae2c-24483f5aab63'],
      description:
        'A URI reference (RFC 3986) that identifies the specific occurrence of the problem. This is only an identifier and is not necessarily a resolvable URL.\n',
    }),
    correlationId: t.String({
      examples: ['493c3a1d-f87e-407f-ae2c-24483f5aab63'],
      description:
        'A unique identifier for the request, used for NWS debugging purposes. Please include this identifier with any correspondence to help us investigate your issue.\n',
    }),
  },
  {
    description:
      'Detail about an error. This document conforms to RFC 7807 (Problem Details for HTTP APIs).',
  },
)

export const RegionCodeSchema = t.Union([LandRegionCodeSchema, MarineRegionCodeSchema])

export const SigmetSchema = t.Object(
  {
    id: t.Optional(t.String({ format: 'uri' })),
    issueTime: t.Optional(t.Date()),
    fir: t.Optional(t.Union([t.String(), t.Null()])),
    atsu: t.Optional(ATSUIdentifierSchema),
    sequence: t.Optional(t.Union([t.String(), t.Null()])),
    phenomenon: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const SigmetGeoJsonSchema = t.Intersect([
  GeoJsonFeatureSchema,
  t.Object({ properties: t.Optional(SigmetSchema) }),
])

export const SigmetCollectionGeoJsonSchema = t.Intersect([
  GeoJsonFeatureCollectionSchema,
  t.Object({ features: t.Optional(t.Array(SigmetGeoJsonSchema)) }),
])

export const SigmetSequenceNumberSchema = t.String()

export const TextProductSchema = t.Object(
  {
    '@context': t.Optional(JsonLdContextSchema),
    '@id': t.Optional(t.String({ format: 'uri' })),
    id: t.Optional(t.String()),
    wmoCollectiveId: t.Optional(t.String()),
    issuingOffice: t.Optional(t.String()),
    issuanceTime: t.Optional(t.Date()),
    productCode: t.Optional(t.String()),
    productName: t.Optional(t.String()),
    productText: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const TextProductCollectionSchema = t.Object(
  { '@context': t.Optional(JsonLdContextSchema), '@graph': t.Optional(t.Array(TextProductSchema)) },
  { additionalProperties: false },
)

export const TextProductTypeCollectionSchema = t.Object(
  {
    '@context': t.Optional(JsonLdContextSchema),
    '@graph': t.Optional(
      t.Array(
        t.Object(
          { productCode: t.String(), productName: t.String() },
          { additionalProperties: false },
        ),
      ),
    ),
  },
  { additionalProperties: false },
)

export const TextProductLocationCollectionSchema = t.Object(
  {
    '@context': t.Optional(JsonLdContextSchema),
    locations: t.Optional(t.Record(t.String(), t.Union([t.String(), t.Null()]))),
  },
  { additionalProperties: false },
)

export const TimeSchema = t.String({
  pattern: '^([01][0-9]|2[0-3])[0-5][0-9]$',
  description: 'A time (in HHMM format). This is always specified in UTC (Zulu) time.',
})

export const ZoneSchema = t.Object(
  {
    '@context': t.Optional(JsonLdContextSchema),
    geometry: t.Optional(GeometryStringSchema),
    '@id': t.Optional(t.String({ format: 'uri' })),
    '@type': t.Optional(t.Literal('wx:Zone')),
    id: t.Optional(NWSZoneIDSchema),
    type: t.Optional(NWSZoneTypeSchema),
    name: t.Optional(t.String()),
    effectiveDate: t.Optional(t.Date()),
    expirationDate: t.Optional(t.Date()),
    state: t.Optional(t.Union([StateTerritoryCodeSchema, t.Literal(''), t.Null()])),
    forecastOffice: t.Optional(t.String({ format: 'uri' })),
    gridIdentifier: t.Optional(t.String()),
    awipsLocationIdentifier: t.Optional(t.String()),
    cwa: t.Optional(t.Array(NWSForecastOfficeIdSchema, { deprecated: true })),
    forecastOffices: t.Optional(t.Array(t.String({ format: 'uri' }), { deprecated: true })),
    timeZone: t.Optional(t.Array(t.String())),
    observationStations: t.Optional(t.Array(t.String({ format: 'uri' }))),
    radarStation: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ZoneGeoJsonSchema = t.Intersect([
  GeoJsonFeatureSchema,
  t.Object({ properties: t.Optional(ZoneSchema) }),
])

export const ZoneJsonLdSchema = ZoneSchema

export const ZoneCollectionGeoJsonSchema = t.Intersect([
  GeoJsonFeatureCollectionSchema,
  t.Object({ features: t.Optional(t.Array(t.Object({ properties: t.Optional(ZoneSchema) }))) }),
])

export const ZoneCollectionJsonLdSchema = t.Object(
  { '@context': t.Optional(JsonLdContextSchema), '@graph': t.Optional(t.Array(ZoneSchema)) },
  { additionalProperties: false },
)

export const ZoneForecastSchema = t.Object(
  {
    '@context': t.Optional(JsonLdContextSchema),
    geometry: t.Optional(GeometryStringSchema),
    zone: t.Optional(
      t.String({ format: 'uri', description: 'An API link to the zone this forecast is for.' }),
    ),
    updated: t.Optional(
      t.Date({ description: 'The time this zone forecast product was published.' }),
    ),
    periods: t.Optional(
      t.Array(
        t.Object(
          {
            number: t.Integer({
              maximum: 9007199254740991,
              description: 'A sequential identifier number.',
            }),
            name: t.String({
              examples: ['This Afternoon'],
              description: 'A textual description of the period.',
            }),
            detailedForecast: t.String({
              description: 'A detailed textual forecast for the period.',
            }),
          },
          { additionalProperties: false },
        ),
        { description: 'An array of forecast periods.' },
      ),
    ),
  },
  { additionalProperties: false, description: 'An object representing a zone area forecast.' },
)

export const ZoneForecastGeoJsonSchema = t.Intersect([
  GeoJsonFeatureSchema,
  t.Object({ properties: t.Optional(ZoneForecastSchema) }),
])

export const ZoneForecastJsonLdSchema = ZoneForecastSchema
