import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AlertIdSchema = z
  .string()
  .meta({ description: 'The identifier of the alert message.' })

export type AlertId = z.infer<typeof AlertIdSchema>

export const NWSZoneIDSchema = z
  .string()
  .regex(
    /^(A[KLMNRSZ]|C[AOT]|D[CE]|F[LM]|G[AMU]|I[ADLN]|K[SY]|L[ACEHMOS]|M[ADEHINOPST]|N[CDEHJMVY]|O[HKR]|P[AHKMRSWZ]|S[CDL]|T[NX]|UT|V[AIT]|W[AIVY]|[HR]I)[CZ]\d{3}$/,
  )
  .meta({
    description:
      'UGC identifier for a NWS forecast zone or county.\nThe first two letters will correspond to either a state code or marine area code (see #/components/schemas/StateTerritoryCode and #/components/schemas/MarineAreaCode for lists of valid letter combinations).\nThe third letter will be Z for public/fire zone or C for county.\n',
  })

export type NWSZoneID = z.infer<typeof NWSZoneIDSchema>

export const AlertStatusSchema = z.enum(['Actual', 'Exercise', 'System', 'Test', 'Draft'])

export type AlertStatus = z.infer<typeof AlertStatusSchema>

export const AlertMessageTypeSchema = z.enum(['Alert', 'Update', 'Cancel', 'Ack', 'Error'])

export type AlertMessageType = z.infer<typeof AlertMessageTypeSchema>

export const AlertSeveritySchema = z.enum(['Extreme', 'Severe', 'Moderate', 'Minor', 'Unknown'])

export type AlertSeverity = z.infer<typeof AlertSeveritySchema>

export const AlertCertaintySchema = z.enum([
  'Observed',
  'Likely',
  'Possible',
  'Unlikely',
  'Unknown',
])

export type AlertCertainty = z.infer<typeof AlertCertaintySchema>

export const AlertUrgencySchema = z.enum(['Immediate', 'Expected', 'Future', 'Past', 'Unknown'])

export type AlertUrgency = z.infer<typeof AlertUrgencySchema>

export const AlertSchema = z
  .object({
    id: AlertIdSchema.exactOptional(),
    areaDesc: z
      .string()
      .meta({ description: 'A textual description of the area affected by the alert.' })
      .exactOptional(),
    geocode: z
      .object({
        UGC: z
          .array(NWSZoneIDSchema)
          .meta({ description: 'A list of NWS public zone or county identifiers.' })
          .exactOptional(),
        SAME: z
          .array(z.string().regex(/^\d{6}$/))
          .meta({
            description:
              'A list of SAME (Specific Area Message Encoding) codes for affected counties.',
          })
          .exactOptional(),
      })
      .meta({
        description: 'Lists of codes for NWS public zones and counties affected by the alert.',
      })
      .exactOptional(),
    affectedZones: z
      .array(z.url())
      .meta({
        description:
          'An array of API links for zones affected by the alert. This is an API-specific extension field and is not part of the CAP specification.\n',
      })
      .exactOptional(),
    references: z
      .array(
        z.object({
          '@id': z.url().meta({ description: 'An API link to the prior alert.' }).exactOptional(),
          identifier: AlertIdSchema.exactOptional(),
          sender: z
            .string()
            .meta({ description: 'The sender of the prior alert.' })
            .exactOptional(),
          sent: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The time the prior alert was sent.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'A list of prior alerts that this alert updates or replaces.' })
      .exactOptional(),
    sent: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time of the origination of the alert message.' })
      .exactOptional(),
    effective: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The effective time of the information of the alert message.' })
      .exactOptional(),
    onset: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The expected time of the beginning of the subject event of the alert message.',
      })
      .exactOptional(),
    expires: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The expiry time of the information of the alert message.' })
      .exactOptional(),
    ends: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The expected end time of the subject event of the alert message.' })
      .exactOptional(),
    status: AlertStatusSchema.exactOptional(),
    messageType: AlertMessageTypeSchema.exactOptional(),
    category: z
      .enum([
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
      ])
      .meta({
        description: 'The code denoting the category of the subject event of the alert message.',
      })
      .exactOptional(),
    severity: AlertSeveritySchema.exactOptional(),
    certainty: AlertCertaintySchema.exactOptional(),
    urgency: AlertUrgencySchema.exactOptional(),
    event: z
      .string()
      .meta({
        description: 'The text denoting the type of the subject event of the alert message.',
      })
      .exactOptional(),
    sender: z.string().meta({ description: 'Email address of the NWS webmaster.' }).exactOptional(),
    senderName: z
      .string()
      .meta({ description: 'The text naming the originator of the alert message.' })
      .exactOptional(),
    headline: z
      .string()
      .nullable()
      .meta({ description: 'The text headline of the alert message.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The text describing the subject event of the alert message.' })
      .exactOptional(),
    instruction: z
      .string()
      .nullable()
      .meta({
        description:
          'The text describing the recommended action to be taken by recipients of the alert message.\n',
      })
      .exactOptional(),
    note: z
      .string()
      .nullable()
      .meta({
        description:
          'The text note accompanying the alert message. Per CAP spec, this should accompany alerts with a status of "Test".\n',
      })
      .exactOptional(),
    response: z
      .enum([
        'Shelter',
        'Evacuate',
        'Prepare',
        'Execute',
        'Avoid',
        'Monitor',
        'Assess',
        'AllClear',
        'None',
      ])
      .meta({
        description:
          'The code denoting the type of action recommended for the target audience.\nThis corresponds to responseType in the CAP specification.\n',
      })
      .exactOptional(),
    parameters: z
      .record(z.string(), z.array(z.any()))
      .meta({
        description:
          'System-specific additional parameters associated with the alert message.\nThe keys in this object correspond to parameter definitions in the NWS CAP specification.\n',
      })
      .exactOptional(),
    scope: z
      .enum(['Public', 'Restricted', 'Private'])
      .meta({ description: 'The code denoting the intended distribution of the alert message.' })
      .exactOptional(),
    code: z
      .string()
      .meta({ description: 'The code denoting the special handling of the alert message.' })
      .exactOptional(),
    language: z
      .string()
      .meta({
        description: 'The code denoting the language of the info sub-element of the alert message.',
      })
      .exactOptional(),
    web: z
      .string()
      .meta({
        description:
          'The identifier of the hyperlink associating additional information within the alert message.',
      })
      .exactOptional(),
    eventCode: z
      .record(z.string(), z.array(z.any()))
      .meta({
        description:
          'System-specific code identifiying the event type of the alert message The keys in this object correspond to eventCode definitions in the NWS CAP specification.\n',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An object representing a public alert message.\nUnless otherwise noted, the fields in this object correspond to the National Weather Service CAP v1.2 specification, which extends the OASIS Common Alerting Protocol (CAP) v1.2 specification and USA Integrated Public Alert and Warning System (IPAWS) Profile v1.0. Refer to this documentation for more complete information.\nhttp://docs.oasis-open.org/emergency/cap/v1.2/CAP-v1.2-os.html http://docs.oasis-open.org/emergency/cap/v1.2/ipaws-profile/v1.0/cs01/cap-v1.2-ipaws-profile-cs01.html https://vlab.noaa.gov/web/nws-common-alerting-protocol/cap-documentation\n',
  })

export type Alert = z.infer<typeof AlertSchema>

export const ActiveAlertCollectionSchema = z.object({
  title: z
    .string()
    .meta({ description: 'A title describing the alert collection' })
    .exactOptional(),
  updated: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The last time a change occurred to this collection' })
    .exactOptional(),
})

export type ActiveAlertCollection = z.infer<typeof ActiveAlertCollectionSchema>

export const PaginationInfoSchema = z
  .strictObject({ next: z.url().meta({ description: 'A link to the next page of records' }) })
  .meta({ description: 'Links for retrieving more data from paged data sets' })

export type PaginationInfo = z.infer<typeof PaginationInfoSchema>

export const AlertCollectionSchema = z.object({
  title: z
    .string()
    .meta({ description: 'A title describing the alert collection' })
    .exactOptional(),
  updated: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The last time a change occurred to this collection' })
    .exactOptional(),
  pagination: PaginationInfoSchema.exactOptional(),
})

export type AlertCollection = z.infer<typeof AlertCollectionSchema>

export const JsonLdContextSchema = z.union([z.array(z.any()), z.object({})])

export type JsonLdContext = z.infer<typeof JsonLdContextSchema>

export const GeoJsonCoordinateSchema = z
  .array(z.number())
  .min(2)
  .meta({
    description:
      'A GeoJSON coordinate. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
  })

export type GeoJsonCoordinate = z.infer<typeof GeoJsonCoordinateSchema>

export const GeoJsonBoundingBoxSchema = z
  .array(z.number())
  .min(4)
  .meta({
    description:
      'A GeoJSON bounding box. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
  })

export type GeoJsonBoundingBox = z.infer<typeof GeoJsonBoundingBoxSchema>

export const GeoJsonLineStringSchema = z
  .array(GeoJsonCoordinateSchema)
  .min(2)
  .meta({
    description:
      'A GeoJSON line string. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
  })

export type GeoJsonLineString = z.infer<typeof GeoJsonLineStringSchema>

export const GeoJsonPolygonSchema = z
  .array(z.array(GeoJsonCoordinateSchema).min(4))
  .meta({
    description:
      'A GeoJSON polygon. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
  })

export type GeoJsonPolygon = z.infer<typeof GeoJsonPolygonSchema>

export const GeoJsonGeometrySchema = z
  .xor([
    z.object({
      type: z.literal('Point'),
      coordinates: GeoJsonCoordinateSchema,
      bbox: GeoJsonBoundingBoxSchema.exactOptional(),
    }),
    z.object({
      type: z.literal('LineString'),
      coordinates: GeoJsonLineStringSchema,
      bbox: GeoJsonBoundingBoxSchema.exactOptional(),
    }),
    z.object({
      type: z.literal('Polygon'),
      coordinates: GeoJsonPolygonSchema,
      bbox: GeoJsonBoundingBoxSchema.exactOptional(),
    }),
    z.object({
      type: z.literal('MultiPoint'),
      coordinates: z.array(GeoJsonCoordinateSchema),
      bbox: GeoJsonBoundingBoxSchema.exactOptional(),
    }),
    z.object({
      type: z.literal('MultiLineString'),
      coordinates: z.array(GeoJsonLineStringSchema),
      bbox: GeoJsonBoundingBoxSchema.exactOptional(),
    }),
    z.object({
      type: z.literal('MultiPolygon'),
      coordinates: z.array(GeoJsonPolygonSchema),
      bbox: GeoJsonBoundingBoxSchema.exactOptional(),
    }),
    z.null(),
  ])
  .meta({
    description:
      'A GeoJSON geometry object. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
  })

export type GeoJsonGeometry = z.infer<typeof GeoJsonGeometrySchema>

export const GeoJsonFeatureSchema = z
  .strictObject({
    '@context': JsonLdContextSchema.exactOptional(),
    id: z.url().exactOptional(),
    type: z.literal('Feature'),
    geometry: GeoJsonGeometrySchema,
    properties: z.object({}),
  })
  .meta({
    description:
      'A GeoJSON feature. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
  })

export type GeoJsonFeature = z.infer<typeof GeoJsonFeatureSchema>

export const GeoJsonFeatureCollectionSchema = z
  .object({
    '@context': JsonLdContextSchema.exactOptional(),
    type: z.literal('FeatureCollection'),
    features: z.array(GeoJsonFeatureSchema),
  })
  .meta({
    description:
      'A GeoJSON feature collection. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
  })

export type GeoJsonFeatureCollection = z.infer<typeof GeoJsonFeatureCollectionSchema>

export const ActiveAlertCollectionGeoJsonSchema = z.intersection(
  z.intersection(
    GeoJsonFeatureCollectionSchema,
    z.object({
      features: z.array(z.object({ properties: AlertSchema.exactOptional() })).exactOptional(),
    }),
  ),
  ActiveAlertCollectionSchema,
)

export type ActiveAlertCollectionGeoJson = z.infer<typeof ActiveAlertCollectionGeoJsonSchema>

export const AlertCollectionGeoJsonSchema = z.intersection(
  z.intersection(
    GeoJsonFeatureCollectionSchema,
    z.object({
      features: z.array(z.object({ properties: AlertSchema.exactOptional() })).exactOptional(),
    }),
  ),
  AlertCollectionSchema,
)

export type AlertCollectionGeoJson = z.infer<typeof AlertCollectionGeoJsonSchema>

export const ActiveAlertCollectionJsonLdSchema = z.intersection(
  ActiveAlertCollectionSchema,
  z.object({
    '@context': JsonLdContextSchema.exactOptional(),
    '@graph': z.array(AlertSchema).exactOptional(),
  }),
)

export type ActiveAlertCollectionJsonLd = z.infer<typeof ActiveAlertCollectionJsonLdSchema>

export const AlertCollectionJsonLdSchema = z.intersection(
  AlertCollectionSchema,
  z.object({
    '@context': JsonLdContextSchema.exactOptional(),
    '@graph': z.array(AlertSchema).exactOptional(),
  }),
)

export type AlertCollectionJsonLd = z.infer<typeof AlertCollectionJsonLdSchema>

export const AlertCapSchema = z.object({})

export type AlertCap = z.infer<typeof AlertCapSchema>

export const AlertGeoJsonSchema = z.intersection(
  GeoJsonFeatureSchema,
  z.object({ properties: AlertSchema.exactOptional() }),
)

export type AlertGeoJson = z.infer<typeof AlertGeoJsonSchema>

export const AlertJsonLdSchema = z.object({ '@graph': z.array(AlertSchema).exactOptional() })

export type AlertJsonLd = z.infer<typeof AlertJsonLdSchema>

export const AlertXMLParameterSchema = z.object({
  valueName: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type AlertXMLParameter = z.infer<typeof AlertXMLParameterSchema>

export const AlertAtomEntrySchema = z
  .object({
    id: z.string().exactOptional(),
    updated: z.string().exactOptional(),
    published: z.string().exactOptional(),
    author: z.object({ name: z.string().exactOptional() }).exactOptional(),
    summary: z.string().exactOptional(),
    event: z.string().exactOptional(),
    sent: z.string().exactOptional(),
    effective: z.string().exactOptional(),
    expires: z.string().exactOptional(),
    status: z.string().exactOptional(),
    msgType: z.string().exactOptional(),
    category: z.string().exactOptional(),
    urgency: z.string().exactOptional(),
    severity: z.string().exactOptional(),
    certainty: z.string().exactOptional(),
    areaDesc: z.string().exactOptional(),
    polygon: z.string().exactOptional(),
    geocode: z.array(AlertXMLParameterSchema).exactOptional(),
    parameter: z.array(AlertXMLParameterSchema).exactOptional(),
  })
  .meta({ description: 'An alert entry in an Atom feed' })

export type AlertAtomEntry = z.infer<typeof AlertAtomEntrySchema>

export const AlertAtomFeedSchema = z
  .object({
    id: z.string().exactOptional(),
    generator: z.string().exactOptional(),
    updated: z.string().exactOptional(),
    author: z.object({ name: z.string().exactOptional() }).exactOptional(),
    title: z.string().exactOptional(),
    entry: z.array(AlertAtomEntrySchema).exactOptional(),
  })
  .meta({ description: 'An alert feed in Atom format' })

export type AlertAtomFeed = z.infer<typeof AlertAtomFeedSchema>

export const StateTerritoryCodeSchema = z.enum([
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

export type StateTerritoryCode = z.infer<typeof StateTerritoryCodeSchema>

export const MarineAreaCodeSchema = z
  .enum(['AM', 'AN', 'GM', 'LC', 'LE', 'LH', 'LM', 'LO', 'LS', 'PH', 'PK', 'PM', 'PS', 'PZ', 'SL'])
  .meta({
    description:
      'Marine area code as defined in NWS Directive 10-302:\n* AM: Western North Atlantic Ocean and along U.S. East Coast south of Currituck Beach Light NC following the coastline into Gulf of Mexico to Ocean Reef FL including the Caribbean\n* AN: Western North Atlantic Ocean and along U.S. East Coast from Canadian border south to Currituck Beach Light NC\n* GM: Gulf of Mexico and along the U.S. Gulf Coast from the Mexican border to Ocean Reef FL\n* LC: Lake St. Clair\n* LE: Lake Erie\n* LH: Lake Huron\n* LM: Lake Michigan\n* LO: Lake Ontario\n* LS: Lake Superior\n* PH: Central Pacific Ocean including Hawaiian waters\n* PK: North Pacific Ocean near Alaska and along Alaska coastline including the Bering Sea and the Gulf of Alaska\n* PM: Western Pacific Ocean including Mariana Island waters\n* PS: South Central Pacific Ocean including American Samoa waters\n* PZ: Eastern North Pacific Ocean and along U.S. West Coast from Canadian border to Mexican border\n* SL: St. Lawrence River above St. Regis\n',
  })

export type MarineAreaCode = z.infer<typeof MarineAreaCodeSchema>

export const AreaCodeSchema = z
  .xor([StateTerritoryCodeSchema, MarineAreaCodeSchema])
  .meta({ description: 'State/territory codes and marine area codes' })

export type AreaCode = z.infer<typeof AreaCodeSchema>

export const AstronomicalDataSchema = z
  .object({
    sunrise: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          "The timestamp of sunrise, defined as when the sun angle is 90°35' from vertical.\n",
      })
      .exactOptional(),
    sunset: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          "The timestamp of sunset, defined as when the sun angle is 90°35' from vertical.\n",
      })
      .exactOptional(),
    transit: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The timestamp when the sun reaches its zenith.\n' })
      .exactOptional(),
    civilTwilightBegin: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The timestamp of the onset of civil twilight, defined as when the sun angle is 96° from vertical. This is the beginning of civil dawn and lasts until sunrise.\n',
      })
      .exactOptional(),
    civilTwilightEnd: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The timestamp of the end of civil twilight, defined as when the sun angle is 96° from vertical. This is the end of civil dusk, which begins at sunset.\n',
      })
      .exactOptional(),
    nauticalTwilightBegin: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The timestamp of the onset of nautical twilight, defined as when the sun angle is 102° from vertical. This is the beginning of nautical dawn and lasts until the civil dawn.\n',
      })
      .exactOptional(),
    nauticalTwilightEnd: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The timestamp of the end of nautical twilight, defined as when the sun angle is 102° from vertical. This is the end of nautical dusk, which begins at the end of civil twilight.\n',
      })
      .exactOptional(),
    astronomicalTwilightBegin: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The timestamp of the onset of astronomical twilight, defined as when the sun angle is 108° from vertical. This is the beginning of astronomical dawn and lasts until the nautical dawn.\n',
      })
      .exactOptional(),
    astronomicalTwilightEnd: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The timestamp of the end of astronomical twilight, defined as when the sun angle is 108° from vertical. This is the end of astronomical dusk, which begins at the end of nautical twilight.\n',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An object representing sunrise, sunset, and twilight information for a location.\n',
  })

export type AstronomicalData = z.infer<typeof AstronomicalDataSchema>

export const ATSUIdentifierSchema = z
  .string()
  .regex(/^[A-Z]{3,4}$/)
  .meta({ description: 'ATSU Identifier' })

export type ATSUIdentifier = z.infer<typeof ATSUIdentifierSchema>

export const BinaryFileSchema = z.file()

export type BinaryFile = z.infer<typeof BinaryFileSchema>

export const NWSCenterWeatherServiceUnitIdSchema = z
  .enum([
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
  ])
  .meta({ description: 'Three-letter identifier for a Center Weather Service Unit (CWSU).' })

export type NWSCenterWeatherServiceUnitId = z.infer<typeof NWSCenterWeatherServiceUnitIdSchema>

export const CenterWeatherAdvisorySchema = z.strictObject({
  id: z.string().exactOptional(),
  issueTime: z.iso.datetime({ offset: true }).exactOptional(),
  cwsu: NWSCenterWeatherServiceUnitIdSchema.exactOptional(),
  sequence: z.int().min(101).exactOptional(),
  start: z.iso.datetime({ offset: true }).exactOptional(),
  end: z.iso.datetime({ offset: true }).exactOptional(),
  observedProperty: z.string().exactOptional(),
  text: z.string().exactOptional(),
})

export type CenterWeatherAdvisory = z.infer<typeof CenterWeatherAdvisorySchema>

export const CenterWeatherAdvisoryCollectionGeoJsonSchema = z.intersection(
  GeoJsonFeatureCollectionSchema,
  z.object({
    features: z
      .array(z.object({ properties: CenterWeatherAdvisorySchema.exactOptional() }))
      .exactOptional(),
  }),
)

export type CenterWeatherAdvisoryCollectionGeoJson = z.infer<
  typeof CenterWeatherAdvisoryCollectionGeoJsonSchema
>

export const CenterWeatherAdvisoryGeoJsonSchema = z.intersection(
  GeoJsonFeatureSchema,
  z.object({ properties: CenterWeatherAdvisorySchema.exactOptional() }),
)

export type CenterWeatherAdvisoryGeoJson = z.infer<typeof CenterWeatherAdvisoryGeoJsonSchema>

export const OfficeSchema = z.strictObject({
  '@context': JsonLdContextSchema.exactOptional(),
  '@type': z.literal('GovernmentOrganization').exactOptional(),
  '@id': z.url().exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  address: z
    .strictObject({
      '@type': z.literal('PostalAddress').exactOptional(),
      streetAddress: z.string().exactOptional(),
      addressLocality: z.string().exactOptional(),
      addressRegion: z.string().exactOptional(),
      postalCode: z.string().exactOptional(),
    })
    .exactOptional(),
  telephone: z.string().exactOptional(),
  faxNumber: z.string().exactOptional(),
  email: z.string().exactOptional(),
  sameAs: z.url().exactOptional(),
  nwsRegion: z.string().exactOptional(),
  parentOrganization: z.url().exactOptional(),
  responsibleCounties: z.array(z.url()).exactOptional(),
  responsibleForecastZones: z.array(z.url()).exactOptional(),
  responsibleFireZones: z.array(z.url()).exactOptional(),
  approvedObservationStations: z.array(z.url()).exactOptional(),
})

export type Office = z.infer<typeof OfficeSchema>

export const CenterWeatherServiceUnitJsonLdSchema = OfficeSchema

export type CenterWeatherServiceUnitJsonLd = z.infer<typeof CenterWeatherServiceUnitJsonLdSchema>

export const DateSchema = z.iso.date().meta({ description: 'Date (in YYYY-MM-DD format).' })

export type Date = z.infer<typeof DateSchema>

export const GeometryStringSchema = z
  .string()
  .nullable()
  .meta({ description: 'A geometry represented in Well-Known Text (WKT) format.' })

export type GeometryString = z.infer<typeof GeometryStringSchema>

export const ISO8601IntervalSchema = z
  .xor([
    z
      .string()
      .regex(
        /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
      )
      .meta({ examples: ['2007-03-01T13:00:00Z/2008-05-11T15:30:00Z'] }),
    z
      .string()
      .regex(
        /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?$/,
      )
      .meta({ examples: ['2007-03-01T13:00:00Z/P1Y2M10DT2H30M'] }),
    z
      .string()
      .regex(
        /^P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
      )
      .meta({ examples: ['P1Y2M10DT2H30M/2008-05-11T15:30:00Z'] }),
  ])
  .meta({
    description:
      'A time interval in ISO 8601 format. This can be one of:\n\n    1. Start and end time\n    2. Start time and duration\n    3. Duration and end time\nThe string "NOW" can also be used in place of a start/end time.\n',
  })

export type ISO8601Interval = z.infer<typeof ISO8601IntervalSchema>

export const UnitOfMeasureSchema = z
  .string()
  .regex(/^((wmo|uc|wmoUnit|nwsUnit):)?.*$/)
  .meta({
    description:
      'A string denoting a unit of measure, expressed in the format "{unit}" or "{namespace}:{unit}".\nUnits with the namespace "wmo" or "wmoUnit" are defined in the World Meteorological Organization Codes Registry at http://codes.wmo.int/common/unit and should be canonically resolvable to http://codes.wmo.int/common/unit/{unit}.\nUnits with the namespace "nwsUnit" are currently custom and do not align to any standard.\nUnits with no namespace or the namespace "uc" are compliant with the Unified Code for Units of Measure syntax defined at https://unitsofmeasure.org/. This also aligns with recent versions of the Geographic Markup Language (GML) standard, the IWXXM standard, and OGC Observations and Measurements v2.0 (ISO/DIS 19156).\nNamespaced units are considered deprecated. We will be aligning API to use the same standards as GML/IWXXM in the future.\n',
  })

export type UnitOfMeasure = z.infer<typeof UnitOfMeasureSchema>

export const QuantitativeValueSchema = z
  .strictObject({
    value: z.number().nullable().meta({ description: 'A measured value' }).exactOptional(),
    maxValue: z
      .number()
      .meta({ description: 'The maximum value of a range of measured values' })
      .exactOptional(),
    minValue: z
      .number()
      .meta({ description: 'The minimum value of a range of measured values' })
      .exactOptional(),
    unitCode: UnitOfMeasureSchema.exactOptional(),
    qualityControl: z
      .enum(['Z', 'C', 'S', 'V', 'X', 'Q', 'G', 'B', 'T'])
      .meta({
        description:
          'For values in observation records, the quality control flag from the MADIS system. The definitions of these flags can be found at https://madis.ncep.noaa.gov/madis_sfc_qc_notes.shtml\n',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue\n',
  })

export type QuantitativeValue = z.infer<typeof QuantitativeValueSchema>

export const GridpointQuantitativeValueLayerSchema = z
  .object({
    uom: UnitOfMeasureSchema.exactOptional(),
    values: z.array(
      z.strictObject({ validTime: ISO8601IntervalSchema, value: z.number().nullable() }),
    ),
  })
  .meta({
    description:
      'A gridpoint layer consisting of quantitative values (numeric values with associated units of measure).\n',
  })

export type GridpointQuantitativeValueLayer = z.infer<typeof GridpointQuantitativeValueLayerSchema>

export const GridpointSchema = z
  .looseObject({
    '@context': JsonLdContextSchema.exactOptional(),
    geometry: GeometryStringSchema.exactOptional(),
    '@id': z.url().exactOptional(),
    '@type': z.literal('wx:Gridpoint').exactOptional(),
    updateTime: z.iso.datetime({ offset: true }).exactOptional(),
    validTimes: ISO8601IntervalSchema.exactOptional(),
    elevation: QuantitativeValueSchema.exactOptional(),
    forecastOffice: z.url().exactOptional(),
    gridId: z.string().exactOptional(),
    gridX: z.int().min(0).exactOptional(),
    gridY: z.int().min(0).exactOptional(),
    weather: z
      .object({
        values: z.array(
          z.strictObject({
            validTime: ISO8601IntervalSchema,
            value: z.array(
              z
                .strictObject({
                  coverage: z
                    .enum([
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
                    ])
                    .nullable(),
                  weather: z
                    .enum([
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
                    ])
                    .nullable(),
                  intensity: z.enum(['very_light', 'light', 'moderate', 'heavy']).nullable(),
                  visibility: QuantitativeValueSchema,
                  attributes: z.array(
                    z.enum([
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
                })
                .meta({ description: 'A value object representing expected weather phenomena.' }),
            ),
          }),
        ),
      })
      .exactOptional(),
    hazards: z
      .object({
        values: z.array(
          z.strictObject({
            validTime: ISO8601IntervalSchema,
            value: z.array(
              z
                .object({
                  phenomenon: z
                    .string()
                    .regex(/^\w{2}$/)
                    .meta({
                      description:
                        'Hazard code. This value will correspond to a P-VTEC phenomenon code as defined in NWS Directive 10-1703.\n',
                    }),
                  significance: z
                    .string()
                    .regex(/^\w$/)
                    .meta({
                      description:
                        'Significance code. This value will correspond to a P-VTEC significance code as defined in NWS Directive 10-1703.\nThis will most frequently be "A" for a watch or "Y" for an advisory.\n',
                    }),
                  event_number: z
                    .int()
                    .nullable()
                    .meta({
                      description:
                        'Event number. If this hazard refers to a national or regional center product (such as a Storm Prediction Center convective watch), this value will be the sequence number of that product.\n',
                    }),
                })
                .meta({ description: 'A value object representing an expected hazard.' }),
            ),
          }),
        ),
      })
      .exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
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
        ].includes(key) || GridpointQuantitativeValueLayerSchema.safeParse(value).success,
    ),
  )
  .meta({
    description:
      'Raw forecast data for a 2.5km grid square.\nThis is a list of all potential data layers that may appear. Some layers may not be present in all areas.\n* temperature\n* dewpoint\n* maxTemperature\n* minTemperature\n* relativeHumidity\n* apparentTemperature\n* heatIndex\n* windChill\n* wetBulbGlobeTemperature\n* skyCover\n* windDirection\n* windSpeed\n* windGust\n* weather\n* hazards: Watch and advisory products in effect\n* heatRisk\n* probabilityOfPrecipitation\n* quantitativePrecipitation\n* iceAccumulation\n* snowfallAmount\n* snowLevel\n* ceilingHeight\n* visibility\n* transportWindSpeed\n* transportWindDirection\n* mixingHeight\n* hainesIndex\n* lightningActivityLevel\n* twentyFootWindSpeed\n* twentyFootWindDirection\n* waveHeight\n* wavePeriod\n* waveDirection\n* primarySwellHeight\n* primarySwellDirection\n* secondarySwellHeight\n* secondarySwellDirection\n* wavePeriod2\n* windWaveHeight\n* dispersionIndex\n* pressure: Barometric pressure\n* probabilityOfTropicalStormWinds\n* probabilityOfHurricaneWinds\n* potentialOf15mphWinds\n* potentialOf25mphWinds\n* potentialOf35mphWinds\n* potentialOf45mphWinds\n* potentialOf20mphWindGusts\n* potentialOf30mphWindGusts\n* potentialOf40mphWindGusts\n* potentialOf50mphWindGusts\n* potentialOf60mphWindGusts\n* grasslandFireDangerIndex\n* probabilityOfThunder\n* davisStabilityIndex\n* atmosphericDispersionIndex\n* lowVisibilityOccurrenceRiskIndex\n* stability\n* redFlagThreatIndex\n',
  })

export type Gridpoint = z.infer<typeof GridpointSchema>

export const GridpointGeoJsonSchema = z.intersection(
  GeoJsonFeatureSchema,
  z.object({ properties: GridpointSchema.exactOptional() }),
)

export type GridpointGeoJson = z.infer<typeof GridpointGeoJsonSchema>

export const GridpointJsonLdSchema = GridpointSchema

export type GridpointJsonLd = z.infer<typeof GridpointJsonLdSchema>

export const GridpointForecastUnitsSchema = z
  .enum(['us', 'si'])
  .default('us')
  .meta({ description: 'Denotes the units used in the textual portions of the forecast.' })

export type GridpointForecastUnits = z.infer<typeof GridpointForecastUnitsSchema>

export const Gridpoint12hForecastPeriodSchema = z
  .strictObject({
    number: z.int().min(1).meta({ description: 'Sequential period number.' }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'A textual identifier for the period. This value will not be present for hourly forecasts.\n',
        examples: ['Tuesday Night'],
      })
      .exactOptional(),
    startTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The starting time that this forecast period is valid for.' })
      .exactOptional(),
    endTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The ending time that this forecast period is valid for.' })
      .exactOptional(),
    isDaytime: z
      .boolean()
      .meta({ description: 'Indicates whether this period is daytime or nighttime.' })
      .exactOptional(),
    temperature: z
      .xor([QuantitativeValueSchema, z.int()])
      .meta({
        description:
          'High/low temperature for the period, depending on whether the period is day or night.\nThis property as an integer value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.\n',
      })
      .exactOptional(),
    temperatureUnit: z
      .enum(['F', 'C'])
      .meta({
        description:
          'The unit of the temperature value (Fahrenheit or Celsius).\nThis property is deprecated. Future versions will indicate the unit within the quantitative value object for the temperature property. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.\n',
        deprecated: true,
      })
      .exactOptional(),
    temperatureTrend: z
      .enum(['rising', 'falling'])
      .nullable()
      .meta({
        description:
          'If not null, indicates a non-diurnal temperature trend for the period (either rising temperature overnight, or falling temperature during the day)\n',
      })
      .exactOptional(),
    probabilityOfPrecipitation: QuantitativeValueSchema.meta({
      description: 'Probability of precipitation for the period.',
    }).exactOptional(),
    windSpeed: z
      .xor([QuantitativeValueSchema, z.string()])
      .meta({
        description:
          'Wind speed for the period.\nThis property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.\n',
      })
      .exactOptional(),
    windGust: z
      .xor([QuantitativeValueSchema, z.string(), z.null()])
      .meta({
        description:
          'Peak wind gust for the period.\nThis property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.\n',
      })
      .exactOptional(),
    windDirection: z
      .enum([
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
      ])
      .meta({
        description:
          'The prevailing direction of the wind for the period, using a 16-point compass.',
      })
      .exactOptional(),
    icon: z
      .url()
      .meta({
        description: 'A link to an icon representing the forecast summary.',
        deprecated: true,
      })
      .exactOptional(),
    shortForecast: z
      .string()
      .meta({ description: 'A brief textual forecast summary for the period.' })
      .exactOptional(),
    detailedForecast: z
      .string()
      .meta({ description: 'A detailed textual forecast for the period.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An object containing forecast information for a specific time period (generally 12-hour or 1-hour).\n',
  })

export type Gridpoint12hForecastPeriod = z.infer<typeof Gridpoint12hForecastPeriodSchema>

export const Gridpoint12hForecastSchema = z
  .strictObject({
    '@context': JsonLdContextSchema.exactOptional(),
    geometry: GeometryStringSchema.exactOptional(),
    units: GridpointForecastUnitsSchema.exactOptional(),
    forecastGenerator: z
      .string()
      .meta({
        description:
          'The internal generator class used to create the forecast text (used for NWS debugging).',
      })
      .exactOptional(),
    generatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time this forecast data was generated.' })
      .exactOptional(),
    updateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The last update time of the data this forecast was generated from.' })
      .exactOptional(),
    validTimes: ISO8601IntervalSchema.exactOptional(),
    elevation: QuantitativeValueSchema.exactOptional(),
    periods: z
      .array(Gridpoint12hForecastPeriodSchema)
      .meta({ description: 'An array of forecast periods.' })
      .exactOptional(),
  })
  .meta({ description: 'A multi-day forecast for a 2.5km grid square.' })

export type Gridpoint12hForecast = z.infer<typeof Gridpoint12hForecastSchema>

export const GridpointHourlyForecastPeriodSchema = z
  .strictObject({
    number: z.int().min(1).meta({ description: 'Sequential period number.' }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'A textual identifier for the period. This value will not be present for hourly forecasts.\n',
        examples: ['Tuesday Night'],
      })
      .exactOptional(),
    startTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The starting time that this forecast period is valid for.' })
      .exactOptional(),
    endTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The ending time that this forecast period is valid for.' })
      .exactOptional(),
    isDaytime: z
      .boolean()
      .meta({ description: 'Indicates whether this period is daytime or nighttime.' })
      .exactOptional(),
    temperature: z
      .xor([QuantitativeValueSchema, z.int()])
      .meta({
        description:
          'High/low temperature for the period, depending on whether the period is day or night.\nThis property as an integer value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.\n',
      })
      .exactOptional(),
    temperatureUnit: z
      .enum(['F', 'C'])
      .meta({
        description:
          'The unit of the temperature value (Fahrenheit or Celsius).\nThis property is deprecated. Future versions will indicate the unit within the quantitative value object for the temperature property. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.\n',
        deprecated: true,
      })
      .exactOptional(),
    temperatureTrend: z
      .enum(['rising', 'falling'])
      .nullable()
      .meta({
        description:
          'If not null, indicates a non-diurnal temperature trend for the period (either rising temperature overnight, or falling temperature during the day)\n',
      })
      .exactOptional(),
    probabilityOfPrecipitation: QuantitativeValueSchema.meta({
      description: 'Probability of precipitation for the period.',
    }).exactOptional(),
    dewpoint: QuantitativeValueSchema.meta({
      description: 'Dewpoint. Only provided in hourly forecasts.\n',
    }).exactOptional(),
    relativeHumidity: QuantitativeValueSchema.meta({
      description: 'Relative humidity. Only provided in hourly forecasts.\n',
    }).exactOptional(),
    windSpeed: z
      .xor([QuantitativeValueSchema, z.string()])
      .meta({
        description:
          'Wind speed for the period.\nThis property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.\n',
      })
      .exactOptional(),
    windGust: z
      .xor([QuantitativeValueSchema, z.string(), z.null()])
      .meta({
        description:
          'Peak wind gust for the period.\nThis property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.\n',
      })
      .exactOptional(),
    windDirection: z
      .enum([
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
      ])
      .meta({
        description:
          'The prevailing direction of the wind for the period, using a 16-point compass.',
      })
      .exactOptional(),
    icon: z
      .url()
      .meta({
        description: 'A link to an icon representing the forecast summary.',
        deprecated: true,
      })
      .exactOptional(),
    shortForecast: z
      .string()
      .meta({ description: 'A brief textual forecast summary for the period.' })
      .exactOptional(),
    detailedForecast: z
      .string()
      .meta({ description: 'A detailed textual forecast for the period.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An object containing forecast information for a specific time period (generally 12-hour or 1-hour).\n',
  })

export type GridpointHourlyForecastPeriod = z.infer<typeof GridpointHourlyForecastPeriodSchema>

export const GridpointHourlyForecastSchema = z
  .strictObject({
    '@context': JsonLdContextSchema.exactOptional(),
    geometry: GeometryStringSchema.exactOptional(),
    units: GridpointForecastUnitsSchema.exactOptional(),
    forecastGenerator: z
      .string()
      .meta({
        description:
          'The internal generator class used to create the forecast text (used for NWS debugging).',
      })
      .exactOptional(),
    generatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time this forecast data was generated.' })
      .exactOptional(),
    updateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The last update time of the data this forecast was generated from.' })
      .exactOptional(),
    validTimes: ISO8601IntervalSchema.exactOptional(),
    elevation: QuantitativeValueSchema.exactOptional(),
    periods: z
      .array(GridpointHourlyForecastPeriodSchema)
      .meta({ description: 'An array of forecast periods.' })
      .exactOptional(),
  })
  .meta({ description: 'An hourly forecast for a 2.5km grid square.' })

export type GridpointHourlyForecast = z.infer<typeof GridpointHourlyForecastSchema>

export const Gridpoint12hForecastGeoJsonSchema = z.intersection(
  GeoJsonFeatureSchema,
  z.object({ properties: Gridpoint12hForecastSchema.exactOptional() }),
)

export type Gridpoint12hForecastGeoJson = z.infer<typeof Gridpoint12hForecastGeoJsonSchema>

export const GridpointHourlyForecastGeoJsonSchema = z.intersection(
  GeoJsonFeatureSchema,
  z.object({ properties: GridpointHourlyForecastSchema.exactOptional() }),
)

export type GridpointHourlyForecastGeoJson = z.infer<typeof GridpointHourlyForecastGeoJsonSchema>

export const Gridpoint12hForecastJsonLdSchema = z.intersection(
  Gridpoint12hForecastSchema,
  z.object({ '@context': JsonLdContextSchema, geometry: GeometryStringSchema }),
)

export type Gridpoint12hForecastJsonLd = z.infer<typeof Gridpoint12hForecastJsonLdSchema>

export const GridpointHourlyForecastJsonLdSchema = z.intersection(
  GridpointHourlyForecastSchema,
  z.object({ '@context': JsonLdContextSchema, geometry: GeometryStringSchema }),
)

export type GridpointHourlyForecastJsonLd = z.infer<typeof GridpointHourlyForecastJsonLdSchema>

export const ISO8601DurationSchema = z
  .string()
  .regex(/^P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?$/)
  .meta({ description: 'A time duration in ISO 8601 format.', examples: ['P2DT12H'] })

export type ISO8601Duration = z.infer<typeof ISO8601DurationSchema>

export const LandRegionCodeSchema = z
  .enum(['AR', 'CR', 'ER', 'PR', 'SR', 'WR'])
  .meta({
    description:
      'Land region code. These correspond to the six NWS regional headquarters:\n* AR: Alaska Region\n* CR: Central Region\n* ER: Eastern Region\n* PR: Pacific Region\n* SR: Southern Region\n* WR: Western Region\n',
  })

export type LandRegionCode = z.infer<typeof LandRegionCodeSchema>

export const MarineRegionCodeSchema = z
  .enum(['AL', 'AT', 'GL', 'GM', 'PA', 'PI'])
  .meta({
    description:
      'Marine region code. These are groups of marine areas combined.\n* AL: Alaska waters (PK)\n* AT: Atlantic Ocean (AM, AN)\n* GL: Great Lakes (LC, LE, LH, LM, LO, LS, SL)\n* GM: Gulf of Mexico (GM)\n* PA: Eastern Pacific Ocean and U.S. West Coast (PZ)\n* PI: Central and Western Pacific (PH, PM, PS)\n',
  })

export type MarineRegionCode = z.infer<typeof MarineRegionCodeSchema>

export const MetarPhenomenonSchema = z
  .strictObject({
    intensity: z.enum(['light', 'heavy']).nullable(),
    modifier: z
      .enum(['patches', 'blowing', 'low_drifting', 'freezing', 'shallow', 'partial', 'showers'])
      .nullable(),
    weather: z.enum([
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
    rawString: z.string(),
    inVicinity: z.boolean().exactOptional(),
  })
  .meta({ description: 'An object representing a decoded METAR phenomenon string.' })

export type MetarPhenomenon = z.infer<typeof MetarPhenomenonSchema>

export const MetarSkyCoverageSchema = z.enum(['OVC', 'BKN', 'SCT', 'FEW', 'SKC', 'CLR', 'VV'])

export type MetarSkyCoverage = z.infer<typeof MetarSkyCoverageSchema>

export const NWSConnectDocumentMetadataSchema = z
  .object({
    id: z.uuid().exactOptional(),
    startTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time when the document becomes active. ISO8601 datetime.' })
      .exactOptional(),
    endTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time when the document becomes inactive. ISO8601 datetime.' })
      .exactOptional(),
    updateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the document was last updated. ISO8601 datetime.' })
      .exactOptional(),
    title: z.string().max(50).meta({ description: 'A short title.' }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'A longer description and/or caption.' })
      .exactOptional(),
    priority: z
      .boolean()
      .meta({ description: 'An indicator that a weather story should be emphasized.' })
      .exactOptional(),
    download: z
      .url()
      .meta({ description: 'The URL of the media content for the weather story.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for an NWS Connect document.' })

export type NWSConnectDocumentMetadata = z.infer<typeof NWSConnectDocumentMetadataSchema>

export const NWSForecastOfficeIdSchema = z
  .enum([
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
  ])
  .meta({ description: 'Three-letter identifier for a NWS office.' })

export type NWSForecastOfficeId = z.infer<typeof NWSForecastOfficeIdSchema>

export const NWSNationalHQIdSchema = z
  .literal('NWS')
  .meta({ description: 'Three-letter identifier for NWS National HQ.' })

export type NWSNationalHQId = z.infer<typeof NWSNationalHQIdSchema>

export const NWSRegionalHQIdSchema = z
  .enum(['ARH', 'CRH', 'ERH', 'PRH', 'SRH', 'WRH'])
  .meta({ description: 'Three-letter identifier for a NWS Regional HQ.' })

export type NWSRegionalHQId = z.infer<typeof NWSRegionalHQIdSchema>

export const NWSOfficeIdSchema = z.xor([
  NWSForecastOfficeIdSchema,
  NWSRegionalHQIdSchema,
  NWSNationalHQIdSchema,
])

export type NWSOfficeId = z.infer<typeof NWSOfficeIdSchema>

export const NWSZoneTypeSchema = z.enum([
  'land',
  'marine',
  'forecast',
  'public',
  'coastal',
  'offshore',
  'fire',
  'county',
])

export type NWSZoneType = z.infer<typeof NWSZoneTypeSchema>

export const ObservationSchema = z.strictObject({
  '@context': JsonLdContextSchema.exactOptional(),
  geometry: GeometryStringSchema.exactOptional(),
  '@id': z.url().exactOptional(),
  '@type': z.literal('wx:ObservationStation').exactOptional(),
  elevation: QuantitativeValueSchema.exactOptional(),
  station: z.url().exactOptional(),
  stationId: z.string().exactOptional(),
  stationName: z.string().exactOptional(),
  timestamp: z.iso.datetime({ offset: true }).exactOptional(),
  rawMessage: z.string().exactOptional(),
  textDescription: z.string().exactOptional(),
  icon: z.url().nullable().meta({ deprecated: true }).exactOptional(),
  presentWeather: z.array(MetarPhenomenonSchema).exactOptional(),
  temperature: QuantitativeValueSchema.exactOptional(),
  dewpoint: QuantitativeValueSchema.exactOptional(),
  windDirection: QuantitativeValueSchema.exactOptional(),
  windSpeed: QuantitativeValueSchema.exactOptional(),
  windGust: QuantitativeValueSchema.exactOptional(),
  barometricPressure: QuantitativeValueSchema.exactOptional(),
  seaLevelPressure: QuantitativeValueSchema.exactOptional(),
  visibility: QuantitativeValueSchema.exactOptional(),
  maxTemperatureLast24Hours: QuantitativeValueSchema.exactOptional(),
  minTemperatureLast24Hours: QuantitativeValueSchema.exactOptional(),
  precipitationLastHour: QuantitativeValueSchema.exactOptional(),
  precipitationLast3Hours: QuantitativeValueSchema.exactOptional(),
  precipitationLast6Hours: QuantitativeValueSchema.exactOptional(),
  relativeHumidity: QuantitativeValueSchema.exactOptional(),
  windChill: QuantitativeValueSchema.exactOptional(),
  heatIndex: QuantitativeValueSchema.exactOptional(),
  cloudLayers: z
    .array(z.strictObject({ base: QuantitativeValueSchema, amount: MetarSkyCoverageSchema }))
    .nullable()
    .exactOptional(),
})

export type Observation = z.infer<typeof ObservationSchema>

export const ObservationGeoJsonSchema = z.intersection(
  GeoJsonFeatureSchema,
  z.object({ properties: ObservationSchema.exactOptional() }),
)

export type ObservationGeoJson = z.infer<typeof ObservationGeoJsonSchema>

export const ObservationJsonLdSchema = ObservationSchema

export type ObservationJsonLd = z.infer<typeof ObservationJsonLdSchema>

export const ObservationCollectionGeoJsonSchema = z.intersection(
  GeoJsonFeatureCollectionSchema,
  z.object({
    features: z.array(z.object({ properties: ObservationSchema.exactOptional() })).exactOptional(),
    pagination: PaginationInfoSchema.exactOptional(),
  }),
)

export type ObservationCollectionGeoJson = z.infer<typeof ObservationCollectionGeoJsonSchema>

export const ObservationCollectionJsonLdSchema = z.strictObject({
  '@context': JsonLdContextSchema.exactOptional(),
  '@graph': z.array(ObservationSchema).exactOptional(),
  pagination: PaginationInfoSchema.exactOptional(),
})

export type ObservationCollectionJsonLd = z.infer<typeof ObservationCollectionJsonLdSchema>

export const ObservationStationSchema = z.strictObject({
  '@context': JsonLdContextSchema.exactOptional(),
  geometry: GeometryStringSchema.exactOptional(),
  '@id': z.url().exactOptional(),
  '@type': z.literal('wx:ObservationStation').exactOptional(),
  elevation: QuantitativeValueSchema.exactOptional(),
  stationIdentifier: z.string().exactOptional(),
  name: z.string().exactOptional(),
  timeZone: z.string().exactOptional(),
  provider: z
    .string()
    .meta({ description: 'The data provider for this station. E.g., "ASOS," "MesoWest," etc.' })
    .exactOptional(),
  subProvider: z
    .string()
    .meta({ description: 'The sub-provider of for this station. E.g., "FAA," "DOT," etc.' })
    .exactOptional(),
  forecast: z
    .url()
    .meta({ description: 'A link to the NWS public forecast zone containing this station.' })
    .exactOptional(),
  county: z
    .url()
    .meta({ description: 'A link to the NWS county zone containing this station.' })
    .exactOptional(),
  fireWeatherZone: z
    .url()
    .meta({ description: 'A link to the NWS fire weather forecast zone containing this station.' })
    .exactOptional(),
  distance: QuantitativeValueSchema.exactOptional(),
  bearing: QuantitativeValueSchema.exactOptional(),
})

export type ObservationStation = z.infer<typeof ObservationStationSchema>

export const ObservationStationGeoJsonSchema = z.intersection(
  GeoJsonFeatureSchema,
  z.object({ properties: ObservationStationSchema.exactOptional() }),
)

export type ObservationStationGeoJson = z.infer<typeof ObservationStationGeoJsonSchema>

export const ObservationStationJsonLdSchema = z.intersection(
  ObservationStationSchema,
  z.object({ '@context': JsonLdContextSchema, geometry: GeometryStringSchema }),
)

export type ObservationStationJsonLd = z.infer<typeof ObservationStationJsonLdSchema>

export const ObservationStationCollectionGeoJsonSchema = z.intersection(
  GeoJsonFeatureCollectionSchema,
  z.object({
    features: z
      .array(z.object({ properties: ObservationStationSchema.exactOptional() }))
      .exactOptional(),
    observationStations: z.array(z.url()).exactOptional(),
    pagination: PaginationInfoSchema.exactOptional(),
  }),
)

export type ObservationStationCollectionGeoJson = z.infer<
  typeof ObservationStationCollectionGeoJsonSchema
>

export const ObservationStationCollectionJsonLdSchema = z.strictObject({
  '@context': JsonLdContextSchema.exactOptional(),
  '@graph': z.array(ObservationStationSchema).exactOptional(),
  observationStations: z.array(z.url()).exactOptional(),
  pagination: PaginationInfoSchema.exactOptional(),
})

export type ObservationStationCollectionJsonLd = z.infer<
  typeof ObservationStationCollectionJsonLdSchema
>

export const OfficeBriefingSchema = NWSConnectDocumentMetadataSchema

export type OfficeBriefing = z.infer<typeof OfficeBriefingSchema>

export const OfficeHeadlineSchema = z.object({
  '@context': JsonLdContextSchema.exactOptional(),
  '@id': z.url().exactOptional(),
  id: z.string().exactOptional(),
  office: z.url().exactOptional(),
  important: z.boolean().exactOptional(),
  issuanceTime: z.iso.datetime({ offset: true }).exactOptional(),
  link: z.url().exactOptional(),
  name: z.string().exactOptional(),
  title: z.string().exactOptional(),
  summary: z.string().nullable().exactOptional(),
  content: z.string().exactOptional(),
})

export type OfficeHeadline = z.infer<typeof OfficeHeadlineSchema>

export const OfficeHeadlineCollectionSchema = z.strictObject({
  '@context': JsonLdContextSchema,
  '@graph': z.array(OfficeHeadlineSchema),
})

export type OfficeHeadlineCollection = z.infer<typeof OfficeHeadlineCollectionSchema>

export const OfficeWeatherStorySchema = z.intersection(
  NWSConnectDocumentMetadataSchema,
  z.object({
    altText: z
      .string()
      .meta({
        description:
          'Alternative text description of the content of the image for assistive technology.',
      })
      .exactOptional(),
    order: z
      .int()
      .min(1)
      .max(7)
      .meta({
        description:
          'The order in which a weather story should be displayed. Unique for each object.',
      })
      .exactOptional(),
  }),
)

export type OfficeWeatherStory = z.infer<typeof OfficeWeatherStorySchema>

export const OfficeWeatherStoryCollectionSchema = z.array(OfficeWeatherStorySchema)

export type OfficeWeatherStoryCollection = z.infer<typeof OfficeWeatherStoryCollectionSchema>

export const RelativeLocationSchema = z.object({
  city: z.string().exactOptional(),
  state: z.string().exactOptional(),
  distance: QuantitativeValueSchema.exactOptional(),
  bearing: QuantitativeValueSchema.exactOptional(),
})

export type RelativeLocation = z.infer<typeof RelativeLocationSchema>

export const RelativeLocationGeoJsonSchema = z.intersection(
  GeoJsonFeatureSchema,
  z.object({ properties: RelativeLocationSchema.exactOptional() }),
)

export type RelativeLocationGeoJson = z.infer<typeof RelativeLocationGeoJsonSchema>

export const RelativeLocationJsonLdSchema = z.intersection(
  RelativeLocationSchema,
  z.object({ geometry: GeometryStringSchema }),
)

export type RelativeLocationJsonLd = z.infer<typeof RelativeLocationJsonLdSchema>

export const PointSchema = z.object({
  '@context': JsonLdContextSchema.exactOptional(),
  geometry: GeometryStringSchema.exactOptional(),
  '@id': z.url().exactOptional(),
  '@type': z.literal('wx:Point').exactOptional(),
  cwa: NWSForecastOfficeIdSchema.exactOptional(),
  type: z
    .enum(['land', 'marine'])
    .meta({ description: 'Whether the specific point is on land or marine' })
    .exactOptional(),
  forecastOffice: z.url().exactOptional(),
  gridId: NWSForecastOfficeIdSchema.exactOptional(),
  gridX: z.int().min(0).exactOptional(),
  gridY: z.int().min(0).exactOptional(),
  forecast: z.url().exactOptional(),
  forecastHourly: z.url().exactOptional(),
  forecastGridData: z.url().exactOptional(),
  observationStations: z.url().exactOptional(),
  relativeLocation: z
    .xor([RelativeLocationGeoJsonSchema, RelativeLocationJsonLdSchema])
    .exactOptional(),
  forecastZone: z.url().exactOptional(),
  county: z.url().exactOptional(),
  fireWeatherZone: z.url().exactOptional(),
  timeZone: z.string().exactOptional(),
  radarStation: z.string().exactOptional(),
  astronomicalData: AstronomicalDataSchema.exactOptional(),
  nwr: z
    .object({
      transmitter: z
        .string()
        .nullable()
        .meta({ description: 'Transmitter callsign' })
        .exactOptional(),
      sameCode: z
        .string()
        .meta({ description: "The SAME code of this point's county" })
        .exactOptional(),
      areaBroadcast: z
        .url()
        .nullable()
        .meta({ description: 'A link to the area NWR broadcast from this transmitter' })
        .exactOptional(),
      pointBroadcast: z
        .url()
        .nullable()
        .meta({ description: 'A link to the local NWR broadcast for this point' })
        .exactOptional(),
    })
    .meta({ description: 'NOAA Weather Radio metadata for this point' })
    .exactOptional(),
})

export type Point = z.infer<typeof PointSchema>

export const PointGeoJsonSchema = z.intersection(
  GeoJsonFeatureSchema,
  z.object({ properties: PointSchema.exactOptional() }),
)

export type PointGeoJson = z.infer<typeof PointGeoJsonSchema>

export const PointJsonLdSchema = z.intersection(
  PointSchema,
  z.object({ '@context': JsonLdContextSchema, geometry: GeometryStringSchema }),
)

export type PointJsonLd = z.infer<typeof PointJsonLdSchema>

export const PointStringSchema = z.string().regex(/^(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)$/)

export type PointString = z.infer<typeof PointStringSchema>

export const ProblemDetailSchema = z
  .looseObject({
    type: z
      .url()
      .default('about:blank')
      .meta({
        description:
          'A URI reference (RFC 3986) that identifies the problem type. This is only an identifier and is not necessarily a resolvable URL.\n',
        examples: ['urn:noaa:nws:api:UnexpectedProblem'],
      }),
    title: z
      .string()
      .meta({
        description: 'A short, human-readable summary of the problem type.',
        examples: ['Unexpected Problem'],
      }),
    status: z
      .number()
      .min(100)
      .max(999)
      .meta({
        description:
          'The HTTP status code (RFC 7231, Section 6) generated by the origin server for this occurrence of the problem.\n',
        examples: [500],
      }),
    detail: z
      .string()
      .meta({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
        examples: ['An unexpected problem has occurred.'],
      }),
    instance: z
      .url()
      .meta({
        description:
          'A URI reference (RFC 3986) that identifies the specific occurrence of the problem. This is only an identifier and is not necessarily a resolvable URL.\n',
        examples: ['urn:noaa:nws:api:request:493c3a1d-f87e-407f-ae2c-24483f5aab63'],
      }),
    correlationId: z
      .string()
      .meta({
        description:
          'A unique identifier for the request, used for NWS debugging purposes. Please include this identifier with any correspondence to help us investigate your issue.\n',
        examples: ['493c3a1d-f87e-407f-ae2c-24483f5aab63'],
      }),
  })
  .meta({
    description:
      'Detail about an error. This document conforms to RFC 7807 (Problem Details for HTTP APIs).',
  })

export type ProblemDetail = z.infer<typeof ProblemDetailSchema>

export const RegionCodeSchema = z.xor([LandRegionCodeSchema, MarineRegionCodeSchema])

export type RegionCode = z.infer<typeof RegionCodeSchema>

export const SigmetSchema = z.strictObject({
  id: z.url().exactOptional(),
  issueTime: z.iso.datetime({ offset: true }).exactOptional(),
  fir: z.string().nullable().exactOptional(),
  atsu: ATSUIdentifierSchema.exactOptional(),
  sequence: z.string().nullable().exactOptional(),
  phenomenon: z.url().nullable().exactOptional(),
  start: z.iso.datetime({ offset: true }).exactOptional(),
  end: z.iso.datetime({ offset: true }).exactOptional(),
})

export type Sigmet = z.infer<typeof SigmetSchema>

export const SigmetGeoJsonSchema = z.intersection(
  GeoJsonFeatureSchema,
  z.object({ properties: SigmetSchema.exactOptional() }),
)

export type SigmetGeoJson = z.infer<typeof SigmetGeoJsonSchema>

export const SigmetCollectionGeoJsonSchema = z.intersection(
  GeoJsonFeatureCollectionSchema,
  z.object({ features: z.array(SigmetGeoJsonSchema).exactOptional() }),
)

export type SigmetCollectionGeoJson = z.infer<typeof SigmetCollectionGeoJsonSchema>

export const SigmetSequenceNumberSchema = z.string()

export type SigmetSequenceNumber = z.infer<typeof SigmetSequenceNumberSchema>

export const TextProductSchema = z.strictObject({
  '@context': JsonLdContextSchema.exactOptional(),
  '@id': z.url().exactOptional(),
  id: z.string().exactOptional(),
  wmoCollectiveId: z.string().exactOptional(),
  issuingOffice: z.string().exactOptional(),
  issuanceTime: z.iso.datetime({ offset: true }).exactOptional(),
  productCode: z.string().exactOptional(),
  productName: z.string().exactOptional(),
  productText: z.string().exactOptional(),
})

export type TextProduct = z.infer<typeof TextProductSchema>

export const TextProductCollectionSchema = z.strictObject({
  '@context': JsonLdContextSchema.exactOptional(),
  '@graph': z.array(TextProductSchema).exactOptional(),
})

export type TextProductCollection = z.infer<typeof TextProductCollectionSchema>

export const TextProductTypeCollectionSchema = z.strictObject({
  '@context': JsonLdContextSchema.exactOptional(),
  '@graph': z
    .array(z.strictObject({ productCode: z.string(), productName: z.string() }))
    .exactOptional(),
})

export type TextProductTypeCollection = z.infer<typeof TextProductTypeCollectionSchema>

export const TextProductLocationCollectionSchema = z.strictObject({
  '@context': JsonLdContextSchema.exactOptional(),
  locations: z.record(z.string(), z.string().nullable()).exactOptional(),
})

export type TextProductLocationCollection = z.infer<typeof TextProductLocationCollectionSchema>

export const TimeSchema = z
  .string()
  .regex(/^([01][0-9]|2[0-3])[0-5][0-9]$/)
  .meta({ description: 'A time (in HHMM format). This is always specified in UTC (Zulu) time.' })

export type Time = z.infer<typeof TimeSchema>

export const ZoneSchema = z.strictObject({
  '@context': JsonLdContextSchema.exactOptional(),
  geometry: GeometryStringSchema.exactOptional(),
  '@id': z.url().exactOptional(),
  '@type': z.literal('wx:Zone').exactOptional(),
  id: NWSZoneIDSchema.exactOptional(),
  type: NWSZoneTypeSchema.exactOptional(),
  name: z.string().exactOptional(),
  effectiveDate: z.iso.datetime({ offset: true }).exactOptional(),
  expirationDate: z.iso.datetime({ offset: true }).exactOptional(),
  state: z.xor([StateTerritoryCodeSchema, z.literal(''), z.null()]).exactOptional(),
  forecastOffice: z.url().exactOptional(),
  gridIdentifier: z.string().exactOptional(),
  awipsLocationIdentifier: z.string().exactOptional(),
  cwa: z.array(NWSForecastOfficeIdSchema).meta({ deprecated: true }).exactOptional(),
  forecastOffices: z.array(z.url()).meta({ deprecated: true }).exactOptional(),
  timeZone: z.array(z.string()).exactOptional(),
  observationStations: z.array(z.url()).exactOptional(),
  radarStation: z.string().nullable().exactOptional(),
})

export type Zone = z.infer<typeof ZoneSchema>

export const ZoneGeoJsonSchema = z.intersection(
  GeoJsonFeatureSchema,
  z.object({ properties: ZoneSchema.exactOptional() }),
)

export type ZoneGeoJson = z.infer<typeof ZoneGeoJsonSchema>

export const ZoneJsonLdSchema = ZoneSchema

export type ZoneJsonLd = z.infer<typeof ZoneJsonLdSchema>

export const ZoneCollectionGeoJsonSchema = z.intersection(
  GeoJsonFeatureCollectionSchema,
  z.object({
    features: z.array(z.object({ properties: ZoneSchema.exactOptional() })).exactOptional(),
  }),
)

export type ZoneCollectionGeoJson = z.infer<typeof ZoneCollectionGeoJsonSchema>

export const ZoneCollectionJsonLdSchema = z.strictObject({
  '@context': JsonLdContextSchema.exactOptional(),
  '@graph': z.array(ZoneSchema).exactOptional(),
})

export type ZoneCollectionJsonLd = z.infer<typeof ZoneCollectionJsonLdSchema>

export const ZoneForecastSchema = z
  .strictObject({
    '@context': JsonLdContextSchema.exactOptional(),
    geometry: GeometryStringSchema.exactOptional(),
    zone: z
      .url()
      .meta({ description: 'An API link to the zone this forecast is for.' })
      .exactOptional(),
    updated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time this zone forecast product was published.' })
      .exactOptional(),
    periods: z
      .array(
        z.strictObject({
          number: z.int().meta({ description: 'A sequential identifier number.' }),
          name: z
            .string()
            .meta({
              description: 'A textual description of the period.',
              examples: ['This Afternoon'],
            }),
          detailedForecast: z
            .string()
            .meta({ description: 'A detailed textual forecast for the period.' }),
        }),
      )
      .meta({ description: 'An array of forecast periods.' })
      .exactOptional(),
  })
  .meta({ description: 'An object representing a zone area forecast.' })

export type ZoneForecast = z.infer<typeof ZoneForecastSchema>

export const ZoneForecastGeoJsonSchema = z.intersection(
  GeoJsonFeatureSchema,
  z.object({ properties: ZoneForecastSchema.exactOptional() }),
)

export type ZoneForecastGeoJson = z.infer<typeof ZoneForecastGeoJsonSchema>

export const ZoneForecastJsonLdSchema = ZoneForecastSchema

export type ZoneForecastJsonLd = z.infer<typeof ZoneForecastJsonLdSchema>

export const AlertAreaParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(AreaCodeSchema),
  ),
)
export const AlertCertaintyParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(AlertCertaintySchema),
  ),
)
export const AlertCodeParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string().regex(/^\w{3}$/)),
  ),
)
export const AlertEventNameParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string().regex(/^[A-Za-z0-9 ]+$/)),
  ),
)
export const AlertMessageTypeParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.enum(['alert', 'update', 'cancel'])),
  ),
)
export const AlertPointParamsSchema = PointStringSchema
export const AlertRegionParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(MarineRegionCodeSchema),
  ),
)
export const AlertRegionTypeParamsSchema = z.enum(['land', 'marine'])
export const AlertSeverityParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(AlertSeveritySchema),
  ),
)
export const AlertStatusParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.enum(['actual', 'exercise', 'system', 'test', 'draft'])),
  ),
)
export const AlertUrgencyParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(AlertUrgencySchema),
  ),
)
export const AlertZoneParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(NWSZoneIDSchema),
  ),
)
export const ATSUIdentifierParamsSchema = ATSUIdentifierSchema
export const CallSignParamsSchema = z.string()
export const DateParamsSchema = DateSchema
export const GridpointForecastFeatureFlagsParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.enum(['forecast_temperature_qv', 'forecast_wind_speed_qv'])),
  ),
)
export const GridpointForecastUnitsParamsSchema = GridpointForecastUnitsSchema
export const GridpointWFOParamsSchema = NWSForecastOfficeIdSchema
export const GridpointXParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int().min(0),
)
export const GridpointYParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int().min(0),
)
export const LatitudeParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number().min(-90).max(90).multipleOf(0.0001),
)
export const LongitudeParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number().min(-180).max(180).multipleOf(0.0001),
)
export const LimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(500),
  )
  .default(500)
export const NWSCenterWeatherServiceUnitIdParamsSchema = NWSCenterWeatherServiceUnitIdSchema
export const NWSOfficeIdParamsSchema = NWSOfficeIdSchema
export const NWSZoneIdParamsSchema = NWSZoneIDSchema
export const ObservationStationIdParamsSchema = z.string()
export const PaginationCursorParamsSchema = z.string()
export const QueryDateParamsSchema = DateSchema
export const QueryStartTimeParamsSchema = z.iso.datetime({ offset: true })
export const QueryEndTimeParamsSchema = z.iso.datetime({ offset: true })
export const SigmetSequenceNumberParamsSchema = SigmetSequenceNumberSchema
export const TimeParamsSchema = TimeSchema

export const CorrelationIdHeaderSchema = z.string()
export const RequestIdHeaderSchema = z.string()
export const ServerIdHeaderSchema = z.string()
export const XApiKeyHeaderSchema = z.string()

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
  query: z.object({
    active: z.stringbool().exactOptional(),
    start: z.iso.datetime({ offset: true }).exactOptional(),
    end: z.iso.datetime({ offset: true }).exactOptional(),
    status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['actual', 'exercise', 'system', 'test', 'draft'])),
      )
      .exactOptional(),
    message_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['alert', 'update', 'cancel'])),
      )
      .exactOptional(),
    event: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().regex(/^[A-Za-z0-9 ]+$/)),
      )
      .exactOptional(),
    code: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().regex(/^\w{3}$/)),
      )
      .exactOptional(),
    area: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .union([StateTerritoryCodeSchema, MarineAreaCodeSchema])
            .meta({ description: 'State/territory codes and marine area codes' }),
        ),
      )
      .exactOptional(),
    point: PointStringSchema.exactOptional(),
    region: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(MarineRegionCodeSchema),
      )
      .exactOptional(),
    region_type: z.enum(['land', 'marine']).exactOptional(),
    zone: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(NWSZoneIDSchema),
      )
      .exactOptional(),
    urgency: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AlertUrgencySchema),
      )
      .exactOptional(),
    severity: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AlertSeveritySchema),
      )
      .exactOptional(),
    certainty: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AlertCertaintySchema),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(500)
      .exactOptional(),
    cursor: z.string().exactOptional(),
  }),
  response: z.union([AlertCollectionGeoJsonSchema, AlertCollectionJsonLdSchema]),
})

export const getAlertsActiveHandler = defineHandler({
  query: z.object({
    status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['actual', 'exercise', 'system', 'test', 'draft'])),
      )
      .exactOptional(),
    message_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['alert', 'update', 'cancel'])),
      )
      .exactOptional(),
    event: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().regex(/^[A-Za-z0-9 ]+$/)),
      )
      .exactOptional(),
    code: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().regex(/^\w{3}$/)),
      )
      .exactOptional(),
    area: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .union([StateTerritoryCodeSchema, MarineAreaCodeSchema])
            .meta({ description: 'State/territory codes and marine area codes' }),
        ),
      )
      .exactOptional(),
    point: PointStringSchema.exactOptional(),
    region: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(MarineRegionCodeSchema),
      )
      .exactOptional(),
    region_type: z.enum(['land', 'marine']).exactOptional(),
    zone: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(NWSZoneIDSchema),
      )
      .exactOptional(),
    urgency: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AlertUrgencySchema),
      )
      .exactOptional(),
    severity: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AlertSeveritySchema),
      )
      .exactOptional(),
    certainty: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AlertCertaintySchema),
      )
      .exactOptional(),
  }),
  response: z.union([ActiveAlertCollectionGeoJsonSchema, ActiveAlertCollectionJsonLdSchema]),
})

export const getAlertsActiveCountHandler = defineHandler({
  response: z.object({
    total: z
      .int()
      .min(0)
      .meta({ description: 'The total number of active alerts' })
      .exactOptional(),
    land: z
      .int()
      .min(0)
      .meta({ description: 'The total number of active alerts affecting land zones' })
      .exactOptional(),
    marine: z
      .int()
      .min(0)
      .meta({ description: 'The total number of active alerts affecting marine zones' })
      .exactOptional(),
    regions: z
      .record(z.string(), z.int().min(1))
      .meta({ description: 'Active alerts by marine region' })
      .exactOptional(),
    areas: z
      .record(z.string(), z.int().min(1))
      .meta({ description: 'Active alerts by area (state/territory)' })
      .exactOptional(),
    zones: z
      .record(z.string(), z.int().min(1))
      .meta({ description: 'Active alerts by NWS public zone or county code' })
      .exactOptional(),
  }),
})

export const getAlertsActiveZoneZoneIdHandler = defineHandler({
  param: z.object({ zoneId: NWSZoneIDSchema }),
  response: z.union([ActiveAlertCollectionGeoJsonSchema, ActiveAlertCollectionJsonLdSchema]),
})

export const getAlertsActiveAreaAreaHandler = defineHandler({
  param: z.object({
    area: z
      .union([StateTerritoryCodeSchema, MarineAreaCodeSchema])
      .meta({ description: 'State/territory codes and marine area codes' }),
  }),
  response: z.union([ActiveAlertCollectionGeoJsonSchema, ActiveAlertCollectionJsonLdSchema]),
})

export const getAlertsActiveRegionRegionHandler = defineHandler({
  param: z.object({ region: MarineRegionCodeSchema }),
  response: z.union([ActiveAlertCollectionGeoJsonSchema, ActiveAlertCollectionJsonLdSchema]),
})

export const getAlertsTypesHandler = defineHandler({
  response: z.object({
    eventTypes: z
      .array(z.string())
      .meta({ description: 'A list of recognized event types' })
      .exactOptional(),
  }),
})

export const getAlertsIdHandler = defineHandler({
  param: z.object({ id: AlertIdSchema }),
  response: z.union([AlertGeoJsonSchema, AlertJsonLdSchema]),
})

export const getAviationCwsusCwsuIdHandler = defineHandler({
  param: z.object({ cwsuId: NWSCenterWeatherServiceUnitIdSchema }),
  response: OfficeSchema,
})

export const getAviationCwsusCwsuIdCwasHandler = defineHandler({
  param: z.object({ cwsuId: NWSCenterWeatherServiceUnitIdSchema }),
  response: CenterWeatherAdvisoryCollectionGeoJsonSchema,
})

export const getAviationCwsusCwsuIdCwasDateSequenceHandler = defineHandler({
  param: z.object({
    cwsuId: NWSCenterWeatherServiceUnitIdSchema,
    date: DateSchema,
    sequence: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(100),
    ),
  }),
  response: CenterWeatherAdvisoryGeoJsonSchema,
})

export const getAviationSigmetsHandler = defineHandler({
  query: z.object({
    start: z.iso.datetime({ offset: true }).exactOptional(),
    end: z.iso.datetime({ offset: true }).exactOptional(),
    date: DateSchema.exactOptional(),
    atsu: ATSUIdentifierSchema.exactOptional(),
    sequence: SigmetSequenceNumberSchema.exactOptional(),
  }),
  response: SigmetCollectionGeoJsonSchema,
})

export const getAviationSigmetsAtsuHandler = defineHandler({
  param: z.object({ atsu: ATSUIdentifierSchema }),
  response: SigmetCollectionGeoJsonSchema,
})

export const getAviationSigmetsAtsuDateHandler = defineHandler({
  param: z.object({ atsu: ATSUIdentifierSchema, date: DateSchema }),
  response: SigmetCollectionGeoJsonSchema,
})

export const getAviationSigmetsAtsuDateTimeHandler = defineHandler({
  param: z.object({ atsu: ATSUIdentifierSchema, date: DateSchema, time: TimeSchema }),
  response: SigmetGeoJsonSchema,
})

export const getGlossaryHandler = defineHandler({
  response: z.object({
    '@context': JsonLdContextSchema.exactOptional(),
    glossary: z
      .array(
        z.object({
          term: z.string().meta({ description: 'The term being defined' }).exactOptional(),
          definition: z.string().meta({ description: 'A definition for the term' }).exactOptional(),
        }),
      )
      .meta({ description: 'A list of glossary terms' })
      .exactOptional(),
  }),
})

export const getGridpointsWfoXYHandler = defineHandler({
  param: z.object({
    wfo: NWSForecastOfficeIdSchema,
    x: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    ),
    y: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    ),
  }),
  response: z.union([GridpointGeoJsonSchema, GridpointSchema]),
})

export const getGridpointsWfoXYForecastHandler = defineHandler({
  param: z.object({
    wfo: NWSForecastOfficeIdSchema,
    x: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    ),
    y: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    ),
  }),
  query: z.object({ units: GridpointForecastUnitsSchema.exactOptional() }),
  header: z.object({
    'feature-flags': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['forecast_temperature_qv', 'forecast_wind_speed_qv'])),
      )
      .exactOptional(),
  }),
  response: z.union([Gridpoint12hForecastGeoJsonSchema, Gridpoint12hForecastJsonLdSchema]),
})

export const getGridpointsWfoXYForecastHourlyHandler = defineHandler({
  param: z.object({
    wfo: NWSForecastOfficeIdSchema,
    x: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    ),
    y: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    ),
  }),
  query: z.object({ units: GridpointForecastUnitsSchema.exactOptional() }),
  header: z.object({
    'feature-flags': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['forecast_temperature_qv', 'forecast_wind_speed_qv'])),
      )
      .exactOptional(),
  }),
  response: z.union([GridpointHourlyForecastGeoJsonSchema, GridpointHourlyForecastJsonLdSchema]),
})

export const getGridpointsWfoXYStationsHandler = defineHandler({
  param: z.object({
    wfo: NWSForecastOfficeIdSchema,
    x: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    ),
    y: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    ),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(500)
      .exactOptional(),
  }),
  response: z.union([
    ObservationStationCollectionGeoJsonSchema,
    ObservationStationCollectionJsonLdSchema,
  ]),
})

export const getIconsSetTimeOfDayFirstHandler = defineHandler({
  param: z.object({ set: z.string(), timeOfDay: z.string(), first: z.string() }),
  query: z.object({
    size: z
      .union([
        z.enum(['small', 'medium', 'large']),
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(10).max(500),
        ),
      ])
      .exactOptional(),
    fontsize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2).max(24),
      )
      .exactOptional(),
  }),
})

export const getIconsSetTimeOfDayFirstSecondHandler = defineHandler({
  param: z.object({
    set: z.string(),
    timeOfDay: z.string(),
    first: z.string(),
    second: z.string(),
  }),
  query: z.object({
    size: z
      .union([
        z.enum(['small', 'medium', 'large']),
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(10).max(500),
        ),
      ])
      .exactOptional(),
    fontsize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2).max(24),
      )
      .exactOptional(),
  }),
})

export const getIconsHandler = defineHandler({
  response: z.strictObject({
    '@context': JsonLdContextSchema.exactOptional(),
    icons: z.record(z.string(), z.strictObject({ description: z.string() })),
  }),
})

export const getThumbnailsSatelliteAreaHandler = defineHandler({
  param: z.object({ area: z.enum(['a', 'e', 'g', 'h', 'p', 's', 'w']) }),
})

export const getStationsStationIdObservationsHandler = defineHandler({
  param: z.object({ stationId: z.string() }),
  query: z.object({
    start: z.iso.datetime({ offset: true }).exactOptional(),
    end: z.iso.datetime({ offset: true }).exactOptional(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .exactOptional(),
  }),
  response: z.union([ObservationCollectionGeoJsonSchema, ObservationCollectionJsonLdSchema]),
})

export const getStationsStationIdObservationsLatestHandler = defineHandler({
  param: z.object({ stationId: z.string() }),
  query: z.object({ require_qc: z.stringbool().exactOptional() }),
  response: z.union([ObservationGeoJsonSchema, ObservationSchema]),
})

export const getStationsStationIdObservationsTimeHandler = defineHandler({
  param: z.object({ stationId: z.string(), time: z.iso.datetime({ offset: true }) }),
  response: z.union([ObservationGeoJsonSchema, ObservationSchema]),
})

export const getStationsStationIdTafsHandler = defineHandler({
  param: z.object({ stationId: z.string() }),
  response: z.any(),
})

export const getStationsStationIdTafsDateTimeHandler = defineHandler({
  param: z.object({ stationId: z.string(), date: DateSchema, time: TimeSchema }),
})

export const getStationsHandler = defineHandler({
  query: z.object({
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .union([StateTerritoryCodeSchema, MarineAreaCodeSchema])
            .meta({ description: 'State/territory codes and marine area codes' }),
        ),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(500)
      .exactOptional(),
    cursor: z.string().exactOptional(),
  }),
  response: z.union([
    ObservationStationCollectionGeoJsonSchema,
    ObservationStationCollectionJsonLdSchema,
  ]),
})

export const getStationsStationIdHandler = defineHandler({
  param: z.object({ stationId: z.string() }),
  response: z.union([ObservationStationGeoJsonSchema, ObservationStationJsonLdSchema]),
})

export const getOfficesOfficeIdHandler = defineHandler({
  param: z.object({
    officeId: z.union([NWSForecastOfficeIdSchema, NWSRegionalHQIdSchema, NWSNationalHQIdSchema]),
  }),
  response: OfficeSchema,
})

export const getOfficesOfficeIdBriefingHandler = defineHandler({
  param: z.object({
    officeId: z.union([NWSForecastOfficeIdSchema, NWSRegionalHQIdSchema, NWSNationalHQIdSchema]),
  }),
  response: NWSConnectDocumentMetadataSchema,
})

export const getOfficesOfficeIdBriefingDownloadLatestHandler = defineHandler({
  param: z.object({
    officeId: z.union([NWSForecastOfficeIdSchema, NWSRegionalHQIdSchema, NWSNationalHQIdSchema]),
  }),
})

export const getOfficesOfficeIdBriefingDownloadBriefingIdHandler = defineHandler({
  param: z.object({
    officeId: z.union([NWSForecastOfficeIdSchema, NWSRegionalHQIdSchema, NWSNationalHQIdSchema]),
    briefingId: z.string(),
  }),
})

export const getOfficesOfficeIdHeadlinesHeadlineIdHandler = defineHandler({
  param: z.object({
    officeId: z.union([NWSForecastOfficeIdSchema, NWSRegionalHQIdSchema, NWSNationalHQIdSchema]),
    headlineId: z.string(),
  }),
  response: OfficeHeadlineSchema,
})

export const getOfficesOfficeIdHeadlinesHandler = defineHandler({
  param: z.object({
    officeId: z.union([NWSForecastOfficeIdSchema, NWSRegionalHQIdSchema, NWSNationalHQIdSchema]),
  }),
  response: OfficeHeadlineCollectionSchema,
})

export const getOfficesOfficeIdWeatherstoriesHandler = defineHandler({
  param: z.object({
    officeId: z.union([NWSForecastOfficeIdSchema, NWSRegionalHQIdSchema, NWSNationalHQIdSchema]),
  }),
  response: OfficeWeatherStoryCollectionSchema,
})

export const getOfficesOfficeIdWeatherstoriesDownloadImageIdHandler = defineHandler({
  param: z.object({
    officeId: z.union([NWSForecastOfficeIdSchema, NWSRegionalHQIdSchema, NWSNationalHQIdSchema]),
    imageId: z.string(),
  }),
})

export const getPointsLatitudeLongitudeHandler = defineHandler({
  param: z.object({
    latitude: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number().min(-90).max(90).multipleOf(0.0001),
    ),
    longitude: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number().min(-180).max(180).multipleOf(0.0001),
    ),
  }),
  response: z.union([PointGeoJsonSchema, PointJsonLdSchema]),
})

export const getPointsLatitudeLongitudeRadioHandler = defineHandler({
  param: z.object({
    latitude: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number().min(-90).max(90).multipleOf(0.0001),
    ),
    longitude: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number().min(-180).max(180).multipleOf(0.0001),
    ),
  }),
})

export const getPointsLatitudeLongitudeStationsHandler = defineHandler({
  param: z.object({
    latitude: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number().min(-90).max(90).multipleOf(0.0001),
    ),
    longitude: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number().min(-180).max(180).multipleOf(0.0001),
    ),
  }),
})

export const getRadarServersHandler = defineHandler({
  query: z.object({ reportingHost: z.string().exactOptional() }),
  response: z.any(),
})

export const getRadarServersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ reportingHost: z.string().exactOptional() }),
  response: z.any(),
})

export const getRadarSpgdsHandler = defineHandler({
  query: z.object({
    published: z
      .union([
        z
          .string()
          .regex(
            /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
          )
          .meta({ examples: ['2007-03-01T13:00:00Z/2008-05-11T15:30:00Z'] }),
        z
          .string()
          .regex(
            /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?$/,
          )
          .meta({ examples: ['2007-03-01T13:00:00Z/P1Y2M10DT2H30M'] }),
        z
          .string()
          .regex(
            /^P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
          )
          .meta({ examples: ['P1Y2M10DT2H30M/2008-05-11T15:30:00Z'] }),
      ])
      .meta({
        description:
          'A time interval in ISO 8601 format. This can be one of:\n\n    1. Start and end time\n    2. Start time and duration\n    3. Duration and end time\nThe string "NOW" can also be used in place of a start/end time.\n',
      })
      .exactOptional(),
  }),
  response: z.any(),
})

export const getRadarStationsHandler = defineHandler({
  query: z.object({
    stationType: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().regex(/^[A-Za-z0-9-]+$/)),
      )
      .exactOptional(),
    reportingHost: z.string().exactOptional(),
    host: z.string().exactOptional(),
  }),
  response: z.any(),
})

export const getRadarStationsStationIdHandler = defineHandler({
  param: z.object({ stationId: z.string() }),
  query: z.object({ reportingHost: z.string().exactOptional(), host: z.string().exactOptional() }),
  response: z.any(),
})

export const getRadarStationsStationIdAlarmsHandler = defineHandler({
  param: z.object({ stationId: z.string() }),
  response: z.any(),
})

export const getRadarQueuesHostHandler = defineHandler({
  param: z.object({ host: z.enum(['rds', 'tds']) }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .exactOptional(),
    arrived: z
      .union([
        z
          .string()
          .regex(
            /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
          )
          .meta({ examples: ['2007-03-01T13:00:00Z/2008-05-11T15:30:00Z'] }),
        z
          .string()
          .regex(
            /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?$/,
          )
          .meta({ examples: ['2007-03-01T13:00:00Z/P1Y2M10DT2H30M'] }),
        z
          .string()
          .regex(
            /^P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
          )
          .meta({ examples: ['P1Y2M10DT2H30M/2008-05-11T15:30:00Z'] }),
      ])
      .meta({
        description:
          'A time interval in ISO 8601 format. This can be one of:\n\n    1. Start and end time\n    2. Start time and duration\n    3. Duration and end time\nThe string "NOW" can also be used in place of a start/end time.\n',
      })
      .exactOptional(),
    created: z
      .union([
        z
          .string()
          .regex(
            /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
          )
          .meta({ examples: ['2007-03-01T13:00:00Z/2008-05-11T15:30:00Z'] }),
        z
          .string()
          .regex(
            /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?$/,
          )
          .meta({ examples: ['2007-03-01T13:00:00Z/P1Y2M10DT2H30M'] }),
        z
          .string()
          .regex(
            /^P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
          )
          .meta({ examples: ['P1Y2M10DT2H30M/2008-05-11T15:30:00Z'] }),
      ])
      .meta({
        description:
          'A time interval in ISO 8601 format. This can be one of:\n\n    1. Start and end time\n    2. Start time and duration\n    3. Duration and end time\nThe string "NOW" can also be used in place of a start/end time.\n',
      })
      .exactOptional(),
    published: z
      .union([
        z
          .string()
          .regex(
            /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
          )
          .meta({ examples: ['2007-03-01T13:00:00Z/2008-05-11T15:30:00Z'] }),
        z
          .string()
          .regex(
            /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?$/,
          )
          .meta({ examples: ['2007-03-01T13:00:00Z/P1Y2M10DT2H30M'] }),
        z
          .string()
          .regex(
            /^P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
          )
          .meta({ examples: ['P1Y2M10DT2H30M/2008-05-11T15:30:00Z'] }),
      ])
      .meta({
        description:
          'A time interval in ISO 8601 format. This can be one of:\n\n    1. Start and end time\n    2. Start time and duration\n    3. Duration and end time\nThe string "NOW" can also be used in place of a start/end time.\n',
      })
      .exactOptional(),
    station: z.string().exactOptional(),
    type: z.string().exactOptional(),
    feed: z.string().exactOptional(),
    resolution: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  response: z.any(),
})

export const getRadarProfilersStationIdHandler = defineHandler({
  param: z.object({ stationId: z.string() }),
  query: z.object({
    time: z
      .union([
        z
          .string()
          .regex(
            /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
          )
          .meta({ examples: ['2007-03-01T13:00:00Z/2008-05-11T15:30:00Z'] }),
        z
          .string()
          .regex(
            /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?$/,
          )
          .meta({ examples: ['2007-03-01T13:00:00Z/P1Y2M10DT2H30M'] }),
        z
          .string()
          .regex(
            /^P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
          )
          .meta({ examples: ['P1Y2M10DT2H30M/2008-05-11T15:30:00Z'] }),
      ])
      .meta({
        description:
          'A time interval in ISO 8601 format. This can be one of:\n\n    1. Start and end time\n    2. Start time and duration\n    3. Duration and end time\nThe string "NOW" can also be used in place of a start/end time.\n',
      })
      .exactOptional(),
    interval: ISO8601DurationSchema.exactOptional(),
  }),
  response: z.any(),
})

export const getRadioHandler = defineHandler({
  query: z.object({ cursor: z.string().exactOptional() }),
  response: z.any(),
})

export const getRadioCallSignHandler = defineHandler({
  param: z.object({ callSign: z.string() }),
  response: z.any(),
})

export const getRadioCallSignBroadcastHandler = defineHandler({
  param: z.object({ callSign: z.string() }),
})

export const getProductsHandler = defineHandler({
  query: z.object({
    location: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    start: z.iso.datetime({ offset: true }).exactOptional(),
    end: z.iso.datetime({ offset: true }).exactOptional(),
    office: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().regex(/^[A-Z]{4}$/)),
      )
      .exactOptional(),
    wmoid: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().regex(/^[A-Z]{4}\d{2}$/)),
      )
      .exactOptional(),
    type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().regex(/^\w{3}$/)),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .exactOptional(),
  }),
  response: TextProductCollectionSchema,
})

export const getProductsLocationsHandler = defineHandler({
  response: TextProductLocationCollectionSchema,
})

export const getProductsTypesHandler = defineHandler({ response: TextProductTypeCollectionSchema })

export const getProductsProductIdHandler = defineHandler({
  param: z.object({ productId: z.string() }),
  response: TextProductSchema,
})

export const getProductsTypesTypeIdHandler = defineHandler({
  param: z.object({ typeId: z.string() }),
  response: TextProductCollectionSchema,
})

export const getProductsTypesTypeIdLocationsHandler = defineHandler({
  param: z.object({ typeId: z.string() }),
  response: TextProductLocationCollectionSchema,
})

export const getProductsLocationsLocationIdTypesHandler = defineHandler({
  param: z.object({ locationId: z.string() }),
  response: TextProductTypeCollectionSchema,
})

export const getProductsTypesTypeIdLocationsLocationIdHandler = defineHandler({
  param: z.object({ typeId: z.string(), locationId: z.string() }),
  response: TextProductCollectionSchema,
})

export const getProductsTypesTypeIdLocationsLocationIdLatestHandler = defineHandler({
  param: z.object({ typeId: z.string(), locationId: z.string() }),
  response: TextProductSchema,
})

export const getZonesHandler = defineHandler({
  query: z.object({
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(NWSZoneIDSchema),
      )
      .exactOptional(),
    area: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .union([StateTerritoryCodeSchema, MarineAreaCodeSchema])
            .meta({ description: 'State/territory codes and marine area codes' }),
        ),
      )
      .exactOptional(),
    region: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.union([LandRegionCodeSchema, MarineRegionCodeSchema])),
      )
      .exactOptional(),
    type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(NWSZoneTypeSchema),
      )
      .exactOptional(),
    point: PointStringSchema.exactOptional(),
    include_geometry: z.stringbool().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    effective: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: z.union([ZoneCollectionGeoJsonSchema, ZoneCollectionJsonLdSchema]),
})

export const getZonesTypeHandler = defineHandler({
  param: z.object({ type: NWSZoneTypeSchema }),
  query: z.object({
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(NWSZoneIDSchema),
      )
      .exactOptional(),
    area: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .union([StateTerritoryCodeSchema, MarineAreaCodeSchema])
            .meta({ description: 'State/territory codes and marine area codes' }),
        ),
      )
      .exactOptional(),
    region: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.union([LandRegionCodeSchema, MarineRegionCodeSchema])),
      )
      .exactOptional(),
    type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(NWSZoneTypeSchema),
      )
      .exactOptional(),
    point: PointStringSchema.exactOptional(),
    include_geometry: z.stringbool().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    effective: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: z.union([ZoneCollectionGeoJsonSchema, ZoneCollectionJsonLdSchema]),
})

export const getZonesTypeZoneIdHandler = defineHandler({
  param: z.object({ type: NWSZoneTypeSchema, zoneId: NWSZoneIDSchema }),
  query: z.object({ effective: z.iso.datetime({ offset: true }).exactOptional() }),
  response: z.union([ZoneGeoJsonSchema, ZoneSchema]),
})

export const getZonesTypeZoneIdForecastHandler = defineHandler({
  param: z.object({ type: z.string(), zoneId: NWSZoneIDSchema }),
  response: z.union([ZoneForecastGeoJsonSchema, ZoneForecastSchema]),
})

export const getZonesTypeZoneIdRadioHandler = defineHandler({
  param: z.object({ type: z.literal('county'), zoneId: NWSZoneIDSchema }),
  response: z.any(),
})

export const getZonesForecastZoneIdObservationsHandler = defineHandler({
  param: z.object({ zoneId: NWSZoneIDSchema }),
  query: z.object({
    start: z.iso.datetime({ offset: true }).exactOptional(),
    end: z.iso.datetime({ offset: true }).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .exactOptional(),
  }),
  response: z.union([ObservationCollectionGeoJsonSchema, ObservationCollectionJsonLdSchema]),
})

export const getZonesForecastZoneIdStationsHandler = defineHandler({
  param: z.object({ zoneId: NWSZoneIDSchema }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(500)
      .exactOptional(),
    cursor: z.string().exactOptional(),
  }),
  response: z.union([
    ObservationStationCollectionGeoJsonSchema,
    ObservationStationCollectionJsonLdSchema,
  ]),
})
