import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AlertIdSchema = type('string').describe('The identifier of the alert message.')

export type AlertId = typeof AlertIdSchema.infer

export const NWSZoneIDSchema = type('string')
  .and(
    /^(A[KLMNRSZ]|C[AOT]|D[CE]|F[LM]|G[AMU]|I[ADLN]|K[SY]|L[ACEHMOS]|M[ADEHINOPST]|N[CDEHJMVY]|O[HKR]|P[AHKMRSWZ]|S[CDL]|T[NX]|UT|V[AIT]|W[AIVY]|[HR]I)[CZ]\d{3}$/,
  )
  .describe(
    'UGC identifier for a NWS forecast zone or county.\nThe first two letters will correspond to either a state code or marine area code (see #/components/schemas/StateTerritoryCode and #/components/schemas/MarineAreaCode for lists of valid letter combinations).\nThe third letter will be Z for public/fire zone or C for county.\n',
  )

export type NWSZoneID = typeof NWSZoneIDSchema.infer

export const AlertStatusSchema = type("'Actual' | 'Exercise' | 'System' | 'Test' | 'Draft'")

export type AlertStatus = typeof AlertStatusSchema.infer

export const AlertMessageTypeSchema = type("'Alert' | 'Update' | 'Cancel' | 'Ack' | 'Error'")

export type AlertMessageType = typeof AlertMessageTypeSchema.infer

export const AlertSeveritySchema = type("'Extreme' | 'Severe' | 'Moderate' | 'Minor' | 'Unknown'")

export type AlertSeverity = typeof AlertSeveritySchema.infer

export const AlertCertaintySchema = type(
  "'Observed' | 'Likely' | 'Possible' | 'Unlikely' | 'Unknown'",
)

export type AlertCertainty = typeof AlertCertaintySchema.infer

export const AlertUrgencySchema = type("'Immediate' | 'Expected' | 'Future' | 'Past' | 'Unknown'")

export type AlertUrgency = typeof AlertUrgencySchema.infer

export const AlertSchema = type({
  'id?': AlertIdSchema,
  'areaDesc?': type('string').describe('A textual description of the area affected by the alert.'),
  'geocode?': type({
    'UGC?': type(NWSZoneIDSchema)
      .array()
      .describe('A list of NWS public zone or county identifiers.'),
    'SAME?': type(type('string').and(/^\d{6}$/))
      .array()
      .describe('A list of SAME (Specific Area Message Encoding) codes for affected counties.'),
  }).describe('Lists of codes for NWS public zones and counties affected by the alert.'),
  'affectedZones?': type('string.url[]').describe(
    'An array of API links for zones affected by the alert. This is an API-specific extension field and is not part of the CAP specification.\n',
  ),
  'references?': type(
    type({
      '@id?': type('string.url').describe('An API link to the prior alert.'),
      'identifier?': AlertIdSchema,
      'sender?': type('string').describe('The sender of the prior alert.'),
      'sent?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time the prior alert was sent.'),
    }),
  )
    .array()
    .describe('A list of prior alerts that this alert updates or replaces.'),
  'sent?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time of the origination of the alert message.'),
  'effective?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The effective time of the information of the alert message.'),
  'onset?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The expected time of the beginning of the subject event of the alert message.'),
  'expires?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The expiry time of the information of the alert message.'),
  'ends?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The expected end time of the subject event of the alert message.'),
  'status?': AlertStatusSchema,
  'messageType?': AlertMessageTypeSchema,
  'category?': type(
    "'Met' | 'Geo' | 'Safety' | 'Security' | 'Rescue' | 'Fire' | 'Health' | 'Env' | 'Transport' | 'Infra' | 'CBRNE' | 'Other'",
  ).describe('The code denoting the category of the subject event of the alert message.'),
  'severity?': AlertSeveritySchema,
  'certainty?': AlertCertaintySchema,
  'urgency?': AlertUrgencySchema,
  'event?': type('string').describe(
    'The text denoting the type of the subject event of the alert message.',
  ),
  'sender?': type('string').describe('Email address of the NWS webmaster.'),
  'senderName?': type('string').describe('The text naming the originator of the alert message.'),
  'headline?': type('string | null').describe('The text headline of the alert message.'),
  'description?': type('string').describe(
    'The text describing the subject event of the alert message.',
  ),
  'instruction?': type('string | null').describe(
    'The text describing the recommended action to be taken by recipients of the alert message.\n',
  ),
  'note?': type('string | null').describe(
    'The text note accompanying the alert message. Per CAP spec, this should accompany alerts with a status of "Test".\n',
  ),
  'response?': type(
    "'Shelter' | 'Evacuate' | 'Prepare' | 'Execute' | 'Avoid' | 'Monitor' | 'Assess' | 'AllClear' | 'None'",
  ).describe(
    'The code denoting the type of action recommended for the target audience.\nThis corresponds to responseType in the CAP specification.\n',
  ),
  'parameters?': type({ '[string]': 'unknown[]' }).describe(
    'System-specific additional parameters associated with the alert message.\nThe keys in this object correspond to parameter definitions in the NWS CAP specification.\n',
  ),
  'scope?': type("'Public' | 'Restricted' | 'Private'").describe(
    'The code denoting the intended distribution of the alert message.',
  ),
  'code?': type('string').describe('The code denoting the special handling of the alert message.'),
  'language?': type('string').describe(
    'The code denoting the language of the info sub-element of the alert message.',
  ),
  'web?': type('string').describe(
    'The identifier of the hyperlink associating additional information within the alert message.',
  ),
  'eventCode?': type({ '[string]': 'unknown[]' }).describe(
    'System-specific code identifiying the event type of the alert message The keys in this object correspond to eventCode definitions in the NWS CAP specification.\n',
  ),
}).describe(
  'An object representing a public alert message.\nUnless otherwise noted, the fields in this object correspond to the National Weather Service CAP v1.2 specification, which extends the OASIS Common Alerting Protocol (CAP) v1.2 specification and USA Integrated Public Alert and Warning System (IPAWS) Profile v1.0. Refer to this documentation for more complete information.\nhttp://docs.oasis-open.org/emergency/cap/v1.2/CAP-v1.2-os.html http://docs.oasis-open.org/emergency/cap/v1.2/ipaws-profile/v1.0/cs01/cap-v1.2-ipaws-profile-cs01.html https://vlab.noaa.gov/web/nws-common-alerting-protocol/cap-documentation\n',
)

export type Alert = typeof AlertSchema.infer

export const ActiveAlertCollectionSchema = type({
  'title?': type('string').describe('A title describing the alert collection'),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last time a change occurred to this collection'),
})

export type ActiveAlertCollection = typeof ActiveAlertCollectionSchema.infer

export const PaginationInfoSchema = type({
  next: type('string.url').describe('A link to the next page of records'),
  '+': 'reject',
}).describe('Links for retrieving more data from paged data sets')

export type PaginationInfo = typeof PaginationInfoSchema.infer

export const AlertCollectionSchema = type({
  'title?': type('string').describe('A title describing the alert collection'),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last time a change occurred to this collection'),
  'pagination?': PaginationInfoSchema,
})

export type AlertCollection = typeof AlertCollectionSchema.infer

export const JsonLdContextSchema = type('unknown[]').or(type({}))

export type JsonLdContext = typeof JsonLdContextSchema.infer

export const GeoJsonCoordinateSchema = type('number[]')
  .and(type('unknown[] >= 2'))
  .describe(
    'A GeoJSON coordinate. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
  )

export type GeoJsonCoordinate = typeof GeoJsonCoordinateSchema.infer

export const GeoJsonBoundingBoxSchema = type('number[]')
  .and(type('unknown[] >= 4'))
  .describe(
    'A GeoJSON bounding box. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
  )

export type GeoJsonBoundingBox = typeof GeoJsonBoundingBoxSchema.infer

export const GeoJsonLineStringSchema = type(type(GeoJsonCoordinateSchema).array())
  .and(type('unknown[] >= 2'))
  .describe(
    'A GeoJSON line string. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
  )

export type GeoJsonLineString = typeof GeoJsonLineStringSchema.infer

export const GeoJsonPolygonSchema = type(
  type(type(GeoJsonCoordinateSchema).array()).and(type('unknown[] >= 4')),
)
  .array()
  .describe(
    'A GeoJSON polygon. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
  )

export type GeoJsonPolygon = typeof GeoJsonPolygonSchema.infer

export const GeoJsonGeometrySchema = type(
  type(
    type(
      type(
        type(
          type(
            type({
              type: "'Point'",
              coordinates: GeoJsonCoordinateSchema,
              'bbox?': GeoJsonBoundingBoxSchema,
            }),
          ).or(
            type({
              type: "'LineString'",
              coordinates: GeoJsonLineStringSchema,
              'bbox?': GeoJsonBoundingBoxSchema,
            }),
          ),
        ).or(
          type({
            type: "'Polygon'",
            coordinates: GeoJsonPolygonSchema,
            'bbox?': GeoJsonBoundingBoxSchema,
          }),
        ),
      ).or(
        type({
          type: "'MultiPoint'",
          coordinates: type(GeoJsonCoordinateSchema).array(),
          'bbox?': GeoJsonBoundingBoxSchema,
        }),
      ),
    ).or(
      type({
        type: "'MultiLineString'",
        coordinates: type(GeoJsonLineStringSchema).array(),
        'bbox?': GeoJsonBoundingBoxSchema,
      }),
    ),
  ).or(
    type({
      type: "'MultiPolygon'",
      coordinates: type(GeoJsonPolygonSchema).array(),
      'bbox?': GeoJsonBoundingBoxSchema,
    }),
  ),
)
  .or('null')
  .describe(
    'A GeoJSON geometry object. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
  )

export type GeoJsonGeometry = typeof GeoJsonGeometrySchema.infer

export const GeoJsonFeatureSchema = type({
  '@context?': JsonLdContextSchema,
  'id?': 'string.url',
  type: "'Feature'",
  geometry: GeoJsonGeometrySchema,
  properties: type({}),
  '+': 'reject',
}).describe(
  'A GeoJSON feature. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
)

export type GeoJsonFeature = typeof GeoJsonFeatureSchema.infer

export const GeoJsonFeatureCollectionSchema = type({
  '@context?': JsonLdContextSchema,
  type: "'FeatureCollection'",
  features: type(GeoJsonFeatureSchema).array(),
}).describe(
  'A GeoJSON feature collection. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
)

export type GeoJsonFeatureCollection = typeof GeoJsonFeatureCollectionSchema.infer

export const ActiveAlertCollectionGeoJsonSchema = type(
  type(GeoJsonFeatureCollectionSchema).and(
    type({ 'features?': type(type({ 'properties?': AlertSchema })).array() }),
  ),
).and(ActiveAlertCollectionSchema)

export type ActiveAlertCollectionGeoJson = typeof ActiveAlertCollectionGeoJsonSchema.infer

export const AlertCollectionGeoJsonSchema = type(
  type(GeoJsonFeatureCollectionSchema).and(
    type({ 'features?': type(type({ 'properties?': AlertSchema })).array() }),
  ),
).and(AlertCollectionSchema)

export type AlertCollectionGeoJson = typeof AlertCollectionGeoJsonSchema.infer

export const ActiveAlertCollectionJsonLdSchema = type(ActiveAlertCollectionSchema).and(
  type({ '@context?': JsonLdContextSchema, '@graph?': type(AlertSchema).array() }),
)

export type ActiveAlertCollectionJsonLd = typeof ActiveAlertCollectionJsonLdSchema.infer

export const AlertCollectionJsonLdSchema = type(AlertCollectionSchema).and(
  type({ '@context?': JsonLdContextSchema, '@graph?': type(AlertSchema).array() }),
)

export type AlertCollectionJsonLd = typeof AlertCollectionJsonLdSchema.infer

export const AlertCapSchema = type({})

export type AlertCap = typeof AlertCapSchema.infer

export const AlertGeoJsonSchema = type(GeoJsonFeatureSchema).and(
  type({ 'properties?': AlertSchema }),
)

export type AlertGeoJson = typeof AlertGeoJsonSchema.infer

export const AlertJsonLdSchema = type({ '@graph?': type(AlertSchema).array() })

export type AlertJsonLd = typeof AlertJsonLdSchema.infer

export const AlertXMLParameterSchema = type({ 'valueName?': 'string', 'value?': 'string' })

export type AlertXMLParameter = typeof AlertXMLParameterSchema.infer

export const AlertAtomEntrySchema = type({
  'id?': 'string',
  'updated?': 'string',
  'published?': 'string',
  'author?': type({ 'name?': 'string' }),
  'summary?': 'string',
  'event?': 'string',
  'sent?': 'string',
  'effective?': 'string',
  'expires?': 'string',
  'status?': 'string',
  'msgType?': 'string',
  'category?': 'string',
  'urgency?': 'string',
  'severity?': 'string',
  'certainty?': 'string',
  'areaDesc?': 'string',
  'polygon?': 'string',
  'geocode?': type(AlertXMLParameterSchema).array(),
  'parameter?': type(AlertXMLParameterSchema).array(),
}).describe('An alert entry in an Atom feed')

export type AlertAtomEntry = typeof AlertAtomEntrySchema.infer

export const AlertAtomFeedSchema = type({
  'id?': 'string',
  'generator?': 'string',
  'updated?': 'string',
  'author?': type({ 'name?': 'string' }),
  'title?': 'string',
  'entry?': type(AlertAtomEntrySchema).array(),
}).describe('An alert feed in Atom format')

export type AlertAtomFeed = typeof AlertAtomFeedSchema.infer

export const StateTerritoryCodeSchema = type.enumerated(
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
)

export type StateTerritoryCode = typeof StateTerritoryCodeSchema.infer

export const MarineAreaCodeSchema = type(
  "'AM' | 'AN' | 'GM' | 'LC' | 'LE' | 'LH' | 'LM' | 'LO' | 'LS' | 'PH' | 'PK' | 'PM' | 'PS' | 'PZ' | 'SL'",
).describe(
  'Marine area code as defined in NWS Directive 10-302:\n* AM: Western North Atlantic Ocean and along U.S. East Coast south of Currituck Beach Light NC following the coastline into Gulf of Mexico to Ocean Reef FL including the Caribbean\n* AN: Western North Atlantic Ocean and along U.S. East Coast from Canadian border south to Currituck Beach Light NC\n* GM: Gulf of Mexico and along the U.S. Gulf Coast from the Mexican border to Ocean Reef FL\n* LC: Lake St. Clair\n* LE: Lake Erie\n* LH: Lake Huron\n* LM: Lake Michigan\n* LO: Lake Ontario\n* LS: Lake Superior\n* PH: Central Pacific Ocean including Hawaiian waters\n* PK: North Pacific Ocean near Alaska and along Alaska coastline including the Bering Sea and the Gulf of Alaska\n* PM: Western Pacific Ocean including Mariana Island waters\n* PS: South Central Pacific Ocean including American Samoa waters\n* PZ: Eastern North Pacific Ocean and along U.S. West Coast from Canadian border to Mexican border\n* SL: St. Lawrence River above St. Regis\n',
)

export type MarineAreaCode = typeof MarineAreaCodeSchema.infer

export const AreaCodeSchema = type(StateTerritoryCodeSchema)
  .or(MarineAreaCodeSchema)
  .describe('State/territory codes and marine area codes')

export type AreaCode = typeof AreaCodeSchema.infer

export const AstronomicalDataSchema = type({
  'sunrise?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe("The timestamp of sunrise, defined as when the sun angle is 90°35' from vertical.\n"),
  'sunset?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe("The timestamp of sunset, defined as when the sun angle is 90°35' from vertical.\n"),
  'transit?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The timestamp when the sun reaches its zenith.\n'),
  'civilTwilightBegin?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The timestamp of the onset of civil twilight, defined as when the sun angle is 96° from vertical. This is the beginning of civil dawn and lasts until sunrise.\n',
    ),
  'civilTwilightEnd?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The timestamp of the end of civil twilight, defined as when the sun angle is 96° from vertical. This is the end of civil dusk, which begins at sunset.\n',
    ),
  'nauticalTwilightBegin?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The timestamp of the onset of nautical twilight, defined as when the sun angle is 102° from vertical. This is the beginning of nautical dawn and lasts until the civil dawn.\n',
    ),
  'nauticalTwilightEnd?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The timestamp of the end of nautical twilight, defined as when the sun angle is 102° from vertical. This is the end of nautical dusk, which begins at the end of civil twilight.\n',
    ),
  'astronomicalTwilightBegin?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The timestamp of the onset of astronomical twilight, defined as when the sun angle is 108° from vertical. This is the beginning of astronomical dawn and lasts until the nautical dawn.\n',
    ),
  'astronomicalTwilightEnd?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The timestamp of the end of astronomical twilight, defined as when the sun angle is 108° from vertical. This is the end of astronomical dusk, which begins at the end of nautical twilight.\n',
    ),
}).describe('An object representing sunrise, sunset, and twilight information for a location.\n')

export type AstronomicalData = typeof AstronomicalDataSchema.infer

export const ATSUIdentifierSchema = type('string')
  .and(/^[A-Z]{3,4}$/)
  .describe('ATSU Identifier')

export type ATSUIdentifier = typeof ATSUIdentifierSchema.infer

export const BinaryFileSchema = type('File')

export type BinaryFile = typeof BinaryFileSchema.infer

export const NWSCenterWeatherServiceUnitIdSchema = type
  .enumerated(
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
  )
  .describe('Three-letter identifier for a Center Weather Service Unit (CWSU).')

export type NWSCenterWeatherServiceUnitId = typeof NWSCenterWeatherServiceUnitIdSchema.infer

export const CenterWeatherAdvisorySchema = type({
  'id?': 'string',
  'issueTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'cwsu?': NWSCenterWeatherServiceUnitIdSchema,
  'sequence?': 'number.integer >= 101',
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'observedProperty?': 'string',
  'text?': 'string',
  '+': 'reject',
})

export type CenterWeatherAdvisory = typeof CenterWeatherAdvisorySchema.infer

export const CenterWeatherAdvisoryCollectionGeoJsonSchema = type(
  GeoJsonFeatureCollectionSchema,
).and(type({ 'features?': type(type({ 'properties?': CenterWeatherAdvisorySchema })).array() }))

export type CenterWeatherAdvisoryCollectionGeoJson =
  typeof CenterWeatherAdvisoryCollectionGeoJsonSchema.infer

export const CenterWeatherAdvisoryGeoJsonSchema = type(GeoJsonFeatureSchema).and(
  type({ 'properties?': CenterWeatherAdvisorySchema }),
)

export type CenterWeatherAdvisoryGeoJson = typeof CenterWeatherAdvisoryGeoJsonSchema.infer

export const OfficeSchema = type({
  '@context?': JsonLdContextSchema,
  '@type?': "'GovernmentOrganization'",
  '@id?': 'string.url',
  'id?': 'string',
  'name?': 'string',
  'address?': type({
    '@type?': "'PostalAddress'",
    'streetAddress?': 'string',
    'addressLocality?': 'string',
    'addressRegion?': 'string',
    'postalCode?': 'string',
    '+': 'reject',
  }),
  'telephone?': 'string',
  'faxNumber?': 'string',
  'email?': 'string',
  'sameAs?': 'string.url',
  'nwsRegion?': 'string',
  'parentOrganization?': 'string.url',
  'responsibleCounties?': 'string.url[]',
  'responsibleForecastZones?': 'string.url[]',
  'responsibleFireZones?': 'string.url[]',
  'approvedObservationStations?': 'string.url[]',
  '+': 'reject',
})

export type Office = typeof OfficeSchema.infer

export const CenterWeatherServiceUnitJsonLdSchema = OfficeSchema

export type CenterWeatherServiceUnitJsonLd = typeof CenterWeatherServiceUnitJsonLdSchema.infer

export const DateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe('Date (in YYYY-MM-DD format).')

export type Date = typeof DateSchema.infer

export const GeometryStringSchema = type('string | null').describe(
  'A geometry represented in Well-Known Text (WKT) format.',
)

export type GeometryString = typeof GeometryStringSchema.infer

export const ISO8601IntervalSchema = type(
  type(
    type('string').and(
      /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
    ),
  ).or(
    type('string').and(
      /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?$/,
    ),
  ),
)
  .or(
    type('string').and(
      /^P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
    ),
  )
  .describe(
    'A time interval in ISO 8601 format. This can be one of:\n\n    1. Start and end time\n    2. Start time and duration\n    3. Duration and end time\nThe string "NOW" can also be used in place of a start/end time.\n',
  )

export type ISO8601Interval = typeof ISO8601IntervalSchema.infer

export const UnitOfMeasureSchema = type('string')
  .and(/^((wmo|uc|wmoUnit|nwsUnit):)?.*$/)
  .describe(
    'A string denoting a unit of measure, expressed in the format "{unit}" or "{namespace}:{unit}".\nUnits with the namespace "wmo" or "wmoUnit" are defined in the World Meteorological Organization Codes Registry at http://codes.wmo.int/common/unit and should be canonically resolvable to http://codes.wmo.int/common/unit/{unit}.\nUnits with the namespace "nwsUnit" are currently custom and do not align to any standard.\nUnits with no namespace or the namespace "uc" are compliant with the Unified Code for Units of Measure syntax defined at https://unitsofmeasure.org/. This also aligns with recent versions of the Geographic Markup Language (GML) standard, the IWXXM standard, and OGC Observations and Measurements v2.0 (ISO/DIS 19156).\nNamespaced units are considered deprecated. We will be aligning API to use the same standards as GML/IWXXM in the future.\n',
  )

export type UnitOfMeasure = typeof UnitOfMeasureSchema.infer

export const QuantitativeValueSchema = type({
  'value?': type('number | null').describe('A measured value'),
  'maxValue?': type('number').describe('The maximum value of a range of measured values'),
  'minValue?': type('number').describe('The minimum value of a range of measured values'),
  'unitCode?': UnitOfMeasureSchema,
  'qualityControl?': type("'Z' | 'C' | 'S' | 'V' | 'X' | 'Q' | 'G' | 'B' | 'T'").describe(
    'For values in observation records, the quality control flag from the MADIS system. The definitions of these flags can be found at https://madis.ncep.noaa.gov/madis_sfc_qc_notes.shtml\n',
  ),
  '+': 'reject',
}).describe(
  'A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue\n',
)

export type QuantitativeValue = typeof QuantitativeValueSchema.infer

export const GridpointQuantitativeValueLayerSchema = type({
  'uom?': UnitOfMeasureSchema,
  values: type(
    type({ validTime: ISO8601IntervalSchema, value: 'number | null', '+': 'reject' }),
  ).array(),
}).describe(
  'A gridpoint layer consisting of quantitative values (numeric values with associated units of measure).\n',
)

export type GridpointQuantitativeValueLayer = typeof GridpointQuantitativeValueLayerSchema.infer

export const GridpointSchema = type({
  '@context?': JsonLdContextSchema,
  'geometry?': GeometryStringSchema,
  '@id?': 'string.url',
  '@type?': "'wx:Gridpoint'",
  'updateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'validTimes?': ISO8601IntervalSchema,
  'elevation?': QuantitativeValueSchema,
  'forecastOffice?': 'string.url',
  'gridId?': 'string',
  'gridX?': 'number.integer >= 0',
  'gridY?': 'number.integer >= 0',
  'weather?': type({
    values: type(
      type({
        validTime: ISO8601IntervalSchema,
        value: type(
          type({
            coverage: type(
              "'areas' | 'brief' | 'chance' | 'definite' | 'few' | 'frequent' | 'intermittent' | 'isolated' | 'likely' | 'numerous' | 'occasional' | 'patchy' | 'periods' | 'scattered' | 'slight_chance' | 'widespread'",
            ).or('null'),
            weather: type(
              type.enumerated(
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
              ),
            ).or('null'),
            intensity: "'very_light' | 'light' | 'moderate' | 'heavy' | null",
            visibility: QuantitativeValueSchema,
            attributes: type(
              "'damaging_wind' | 'dry_thunderstorms' | 'flooding' | 'gusty_wind' | 'heavy_rain' | 'large_hail' | 'small_hail' | 'tornadoes'",
            ).array(),
            '+': 'reject',
          }).describe('A value object representing expected weather phenomena.'),
        ).array(),
        '+': 'reject',
      }),
    ).array(),
  }),
  'hazards?': type({
    values: type(
      type({
        validTime: ISO8601IntervalSchema,
        value: type(
          type({
            phenomenon: type('string')
              .and(/^\w{2}$/)
              .describe(
                'Hazard code. This value will correspond to a P-VTEC phenomenon code as defined in NWS Directive 10-1703.\n',
              ),
            significance: type('string')
              .and(/^\w$/)
              .describe(
                'Significance code. This value will correspond to a P-VTEC significance code as defined in NWS Directive 10-1703.\nThis will most frequently be "A" for a watch or "Y" for an advisory.\n',
              ),
            event_number: type('number.integer | null').describe(
              'Event number. If this hazard refers to a national or regional center product (such as a Storm Prediction Center convective watch), this value will be the sequence number of that product.\n',
            ),
          }).describe('A value object representing an expected hazard.'),
        ).array(),
        '+': 'reject',
      }),
    ).array(),
  }),
})
  .narrow((data) =>
    Object.entries(data).every(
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
        ].includes(key) || GridpointQuantitativeValueLayerSchema.allows(value),
    ),
  )
  .describe(
    'Raw forecast data for a 2.5km grid square.\nThis is a list of all potential data layers that may appear. Some layers may not be present in all areas.\n* temperature\n* dewpoint\n* maxTemperature\n* minTemperature\n* relativeHumidity\n* apparentTemperature\n* heatIndex\n* windChill\n* wetBulbGlobeTemperature\n* skyCover\n* windDirection\n* windSpeed\n* windGust\n* weather\n* hazards: Watch and advisory products in effect\n* heatRisk\n* probabilityOfPrecipitation\n* quantitativePrecipitation\n* iceAccumulation\n* snowfallAmount\n* snowLevel\n* ceilingHeight\n* visibility\n* transportWindSpeed\n* transportWindDirection\n* mixingHeight\n* hainesIndex\n* lightningActivityLevel\n* twentyFootWindSpeed\n* twentyFootWindDirection\n* waveHeight\n* wavePeriod\n* waveDirection\n* primarySwellHeight\n* primarySwellDirection\n* secondarySwellHeight\n* secondarySwellDirection\n* wavePeriod2\n* windWaveHeight\n* dispersionIndex\n* pressure: Barometric pressure\n* probabilityOfTropicalStormWinds\n* probabilityOfHurricaneWinds\n* potentialOf15mphWinds\n* potentialOf25mphWinds\n* potentialOf35mphWinds\n* potentialOf45mphWinds\n* potentialOf20mphWindGusts\n* potentialOf30mphWindGusts\n* potentialOf40mphWindGusts\n* potentialOf50mphWindGusts\n* potentialOf60mphWindGusts\n* grasslandFireDangerIndex\n* probabilityOfThunder\n* davisStabilityIndex\n* atmosphericDispersionIndex\n* lowVisibilityOccurrenceRiskIndex\n* stability\n* redFlagThreatIndex\n',
  )

export type Gridpoint = typeof GridpointSchema.infer

export const GridpointGeoJsonSchema = type(GeoJsonFeatureSchema).and(
  type({ 'properties?': GridpointSchema }),
)

export type GridpointGeoJson = typeof GridpointGeoJsonSchema.infer

export const GridpointJsonLdSchema = GridpointSchema

export type GridpointJsonLd = typeof GridpointJsonLdSchema.infer

export const GridpointForecastUnitsSchema = type("'us' | 'si'").describe(
  'Denotes the units used in the textual portions of the forecast.',
)

export type GridpointForecastUnits = typeof GridpointForecastUnitsSchema.infer

export const Gridpoint12hForecastPeriodSchema = type({
  'number?': type('number.integer >= 1').describe('Sequential period number.'),
  'name?': type('string').describe(
    'A textual identifier for the period. This value will not be present for hourly forecasts.\n',
  ),
  'startTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The starting time that this forecast period is valid for.'),
  'endTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The ending time that this forecast period is valid for.'),
  'isDaytime?': type('boolean').describe('Indicates whether this period is daytime or nighttime.'),
  'temperature?': type(QuantitativeValueSchema)
    .or('number.integer')
    .describe(
      'High/low temperature for the period, depending on whether the period is day or night.\nThis property as an integer value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.\n',
    ),
  'temperatureUnit?': type("'F' | 'C'").describe(
    'The unit of the temperature value (Fahrenheit or Celsius).\nThis property is deprecated. Future versions will indicate the unit within the quantitative value object for the temperature property. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.\n',
  ),
  'temperatureTrend?': type("'rising' | 'falling' | null").describe(
    'If not null, indicates a non-diurnal temperature trend for the period (either rising temperature overnight, or falling temperature during the day)\n',
  ),
  'probabilityOfPrecipitation?': QuantitativeValueSchema.describe(
    'Probability of precipitation for the period.',
  ),
  'windSpeed?': type(QuantitativeValueSchema)
    .or('string')
    .describe(
      'Wind speed for the period.\nThis property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.\n',
    ),
  'windGust?': type(type(QuantitativeValueSchema).or('string'))
    .or('null')
    .describe(
      'Peak wind gust for the period.\nThis property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.\n',
    ),
  'windDirection?': type(
    "'N' | 'NNE' | 'NE' | 'ENE' | 'E' | 'ESE' | 'SE' | 'SSE' | 'S' | 'SSW' | 'SW' | 'WSW' | 'W' | 'WNW' | 'NW' | 'NNW'",
  ).describe('The prevailing direction of the wind for the period, using a 16-point compass.'),
  'icon?': type('string.url').describe('A link to an icon representing the forecast summary.'),
  'shortForecast?': type('string').describe('A brief textual forecast summary for the period.'),
  'detailedForecast?': type('string').describe('A detailed textual forecast for the period.'),
  '+': 'reject',
}).describe(
  'An object containing forecast information for a specific time period (generally 12-hour or 1-hour).\n',
)

export type Gridpoint12hForecastPeriod = typeof Gridpoint12hForecastPeriodSchema.infer

export const Gridpoint12hForecastSchema = type({
  '@context?': JsonLdContextSchema,
  'geometry?': GeometryStringSchema,
  'units?': GridpointForecastUnitsSchema,
  'forecastGenerator?': type('string').describe(
    'The internal generator class used to create the forecast text (used for NWS debugging).',
  ),
  'generatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time this forecast data was generated.'),
  'updateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last update time of the data this forecast was generated from.'),
  'validTimes?': ISO8601IntervalSchema,
  'elevation?': QuantitativeValueSchema,
  'periods?': type(Gridpoint12hForecastPeriodSchema)
    .array()
    .describe('An array of forecast periods.'),
  '+': 'reject',
}).describe('A multi-day forecast for a 2.5km grid square.')

export type Gridpoint12hForecast = typeof Gridpoint12hForecastSchema.infer

export const GridpointHourlyForecastPeriodSchema = type({
  'number?': type('number.integer >= 1').describe('Sequential period number.'),
  'name?': type('string').describe(
    'A textual identifier for the period. This value will not be present for hourly forecasts.\n',
  ),
  'startTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The starting time that this forecast period is valid for.'),
  'endTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The ending time that this forecast period is valid for.'),
  'isDaytime?': type('boolean').describe('Indicates whether this period is daytime or nighttime.'),
  'temperature?': type(QuantitativeValueSchema)
    .or('number.integer')
    .describe(
      'High/low temperature for the period, depending on whether the period is day or night.\nThis property as an integer value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.\n',
    ),
  'temperatureUnit?': type("'F' | 'C'").describe(
    'The unit of the temperature value (Fahrenheit or Celsius).\nThis property is deprecated. Future versions will indicate the unit within the quantitative value object for the temperature property. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.\n',
  ),
  'temperatureTrend?': type("'rising' | 'falling' | null").describe(
    'If not null, indicates a non-diurnal temperature trend for the period (either rising temperature overnight, or falling temperature during the day)\n',
  ),
  'probabilityOfPrecipitation?': QuantitativeValueSchema.describe(
    'Probability of precipitation for the period.',
  ),
  'dewpoint?': QuantitativeValueSchema.describe('Dewpoint. Only provided in hourly forecasts.\n'),
  'relativeHumidity?': QuantitativeValueSchema.describe(
    'Relative humidity. Only provided in hourly forecasts.\n',
  ),
  'windSpeed?': type(QuantitativeValueSchema)
    .or('string')
    .describe(
      'Wind speed for the period.\nThis property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.\n',
    ),
  'windGust?': type(type(QuantitativeValueSchema).or('string'))
    .or('null')
    .describe(
      'Peak wind gust for the period.\nThis property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.\n',
    ),
  'windDirection?': type(
    "'N' | 'NNE' | 'NE' | 'ENE' | 'E' | 'ESE' | 'SE' | 'SSE' | 'S' | 'SSW' | 'SW' | 'WSW' | 'W' | 'WNW' | 'NW' | 'NNW'",
  ).describe('The prevailing direction of the wind for the period, using a 16-point compass.'),
  'icon?': type('string.url').describe('A link to an icon representing the forecast summary.'),
  'shortForecast?': type('string').describe('A brief textual forecast summary for the period.'),
  'detailedForecast?': type('string').describe('A detailed textual forecast for the period.'),
  '+': 'reject',
}).describe(
  'An object containing forecast information for a specific time period (generally 12-hour or 1-hour).\n',
)

export type GridpointHourlyForecastPeriod = typeof GridpointHourlyForecastPeriodSchema.infer

export const GridpointHourlyForecastSchema = type({
  '@context?': JsonLdContextSchema,
  'geometry?': GeometryStringSchema,
  'units?': GridpointForecastUnitsSchema,
  'forecastGenerator?': type('string').describe(
    'The internal generator class used to create the forecast text (used for NWS debugging).',
  ),
  'generatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time this forecast data was generated.'),
  'updateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last update time of the data this forecast was generated from.'),
  'validTimes?': ISO8601IntervalSchema,
  'elevation?': QuantitativeValueSchema,
  'periods?': type(GridpointHourlyForecastPeriodSchema)
    .array()
    .describe('An array of forecast periods.'),
  '+': 'reject',
}).describe('An hourly forecast for a 2.5km grid square.')

export type GridpointHourlyForecast = typeof GridpointHourlyForecastSchema.infer

export const Gridpoint12hForecastGeoJsonSchema = type(GeoJsonFeatureSchema).and(
  type({ 'properties?': Gridpoint12hForecastSchema }),
)

export type Gridpoint12hForecastGeoJson = typeof Gridpoint12hForecastGeoJsonSchema.infer

export const GridpointHourlyForecastGeoJsonSchema = type(GeoJsonFeatureSchema).and(
  type({ 'properties?': GridpointHourlyForecastSchema }),
)

export type GridpointHourlyForecastGeoJson = typeof GridpointHourlyForecastGeoJsonSchema.infer

export const Gridpoint12hForecastJsonLdSchema = type(Gridpoint12hForecastSchema).and(
  type({ '@context': JsonLdContextSchema, geometry: GeometryStringSchema }),
)

export type Gridpoint12hForecastJsonLd = typeof Gridpoint12hForecastJsonLdSchema.infer

export const GridpointHourlyForecastJsonLdSchema = type(GridpointHourlyForecastSchema).and(
  type({ '@context': JsonLdContextSchema, geometry: GeometryStringSchema }),
)

export type GridpointHourlyForecastJsonLd = typeof GridpointHourlyForecastJsonLdSchema.infer

export const ISO8601DurationSchema = type('string')
  .and(/^P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?$/)
  .describe('A time duration in ISO 8601 format.')

export type ISO8601Duration = typeof ISO8601DurationSchema.infer

export const LandRegionCodeSchema = type("'AR' | 'CR' | 'ER' | 'PR' | 'SR' | 'WR'").describe(
  'Land region code. These correspond to the six NWS regional headquarters:\n* AR: Alaska Region\n* CR: Central Region\n* ER: Eastern Region\n* PR: Pacific Region\n* SR: Southern Region\n* WR: Western Region\n',
)

export type LandRegionCode = typeof LandRegionCodeSchema.infer

export const MarineRegionCodeSchema = type("'AL' | 'AT' | 'GL' | 'GM' | 'PA' | 'PI'").describe(
  'Marine region code. These are groups of marine areas combined.\n* AL: Alaska waters (PK)\n* AT: Atlantic Ocean (AM, AN)\n* GL: Great Lakes (LC, LE, LH, LM, LO, LS, SL)\n* GM: Gulf of Mexico (GM)\n* PA: Eastern Pacific Ocean and U.S. West Coast (PZ)\n* PI: Central and Western Pacific (PH, PM, PS)\n',
)

export type MarineRegionCode = typeof MarineRegionCodeSchema.infer

export const MetarPhenomenonSchema = type({
  intensity: "'light' | 'heavy' | null",
  modifier:
    "'patches' | 'blowing' | 'low_drifting' | 'freezing' | 'shallow' | 'partial' | 'showers' | null",
  weather: type.enumerated(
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
  ),
  rawString: 'string',
  'inVicinity?': 'boolean',
  '+': 'reject',
}).describe('An object representing a decoded METAR phenomenon string.')

export type MetarPhenomenon = typeof MetarPhenomenonSchema.infer

export const MetarSkyCoverageSchema = type("'OVC' | 'BKN' | 'SCT' | 'FEW' | 'SKC' | 'CLR' | 'VV'")

export type MetarSkyCoverage = typeof MetarSkyCoverageSchema.infer

export const NWSConnectDocumentMetadataSchema = type({
  'id?': 'string.uuid',
  'startTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the document becomes active. ISO8601 datetime.'),
  'endTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the document becomes inactive. ISO8601 datetime.'),
  'updateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the document was last updated. ISO8601 datetime.'),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('A short title.'),
  'description?': type('string').describe('A longer description and/or caption.'),
  'priority?': type('boolean').describe('An indicator that a weather story should be emphasized.'),
  'download?': type('string.url').describe('The URL of the media content for the weather story.'),
}).describe('Metadata for an NWS Connect document.')

export type NWSConnectDocumentMetadata = typeof NWSConnectDocumentMetadataSchema.infer

export const NWSForecastOfficeIdSchema = type
  .enumerated(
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
  )
  .describe('Three-letter identifier for a NWS office.')

export type NWSForecastOfficeId = typeof NWSForecastOfficeIdSchema.infer

export const NWSNationalHQIdSchema = type("'NWS'").describe(
  'Three-letter identifier for NWS National HQ.',
)

export type NWSNationalHQId = typeof NWSNationalHQIdSchema.infer

export const NWSRegionalHQIdSchema = type("'ARH' | 'CRH' | 'ERH' | 'PRH' | 'SRH' | 'WRH'").describe(
  'Three-letter identifier for a NWS Regional HQ.',
)

export type NWSRegionalHQId = typeof NWSRegionalHQIdSchema.infer

export const NWSOfficeIdSchema = type(type(NWSForecastOfficeIdSchema).or(NWSRegionalHQIdSchema)).or(
  NWSNationalHQIdSchema,
)

export type NWSOfficeId = typeof NWSOfficeIdSchema.infer

export const NWSZoneTypeSchema = type(
  "'land' | 'marine' | 'forecast' | 'public' | 'coastal' | 'offshore' | 'fire' | 'county'",
)

export type NWSZoneType = typeof NWSZoneTypeSchema.infer

export const ObservationSchema = type({
  '@context?': JsonLdContextSchema,
  'geometry?': GeometryStringSchema,
  '@id?': 'string.url',
  '@type?': "'wx:ObservationStation'",
  'elevation?': QuantitativeValueSchema,
  'station?': 'string.url',
  'stationId?': 'string',
  'stationName?': 'string',
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'rawMessage?': 'string',
  'textDescription?': 'string',
  'icon?': 'string.url | null',
  'presentWeather?': type(MetarPhenomenonSchema).array(),
  'temperature?': QuantitativeValueSchema,
  'dewpoint?': QuantitativeValueSchema,
  'windDirection?': QuantitativeValueSchema,
  'windSpeed?': QuantitativeValueSchema,
  'windGust?': QuantitativeValueSchema,
  'barometricPressure?': QuantitativeValueSchema,
  'seaLevelPressure?': QuantitativeValueSchema,
  'visibility?': QuantitativeValueSchema,
  'maxTemperatureLast24Hours?': QuantitativeValueSchema,
  'minTemperatureLast24Hours?': QuantitativeValueSchema,
  'precipitationLastHour?': QuantitativeValueSchema,
  'precipitationLast3Hours?': QuantitativeValueSchema,
  'precipitationLast6Hours?': QuantitativeValueSchema,
  'relativeHumidity?': QuantitativeValueSchema,
  'windChill?': QuantitativeValueSchema,
  'heatIndex?': QuantitativeValueSchema,
  'cloudLayers?': type(
    type(
      type({ base: QuantitativeValueSchema, amount: MetarSkyCoverageSchema, '+': 'reject' }),
    ).array(),
  ).or('null'),
  '+': 'reject',
})

export type Observation = typeof ObservationSchema.infer

export const ObservationGeoJsonSchema = type(GeoJsonFeatureSchema).and(
  type({ 'properties?': ObservationSchema }),
)

export type ObservationGeoJson = typeof ObservationGeoJsonSchema.infer

export const ObservationJsonLdSchema = ObservationSchema

export type ObservationJsonLd = typeof ObservationJsonLdSchema.infer

export const ObservationCollectionGeoJsonSchema = type(GeoJsonFeatureCollectionSchema).and(
  type({
    'features?': type(type({ 'properties?': ObservationSchema })).array(),
    'pagination?': PaginationInfoSchema,
  }),
)

export type ObservationCollectionGeoJson = typeof ObservationCollectionGeoJsonSchema.infer

export const ObservationCollectionJsonLdSchema = type({
  '@context?': JsonLdContextSchema,
  '@graph?': type(ObservationSchema).array(),
  'pagination?': PaginationInfoSchema,
  '+': 'reject',
})

export type ObservationCollectionJsonLd = typeof ObservationCollectionJsonLdSchema.infer

export const ObservationStationSchema = type({
  '@context?': JsonLdContextSchema,
  'geometry?': GeometryStringSchema,
  '@id?': 'string.url',
  '@type?': "'wx:ObservationStation'",
  'elevation?': QuantitativeValueSchema,
  'stationIdentifier?': 'string',
  'name?': 'string',
  'timeZone?': 'string',
  'provider?': type('string').describe(
    'The data provider for this station. E.g., "ASOS," "MesoWest," etc.',
  ),
  'subProvider?': type('string').describe(
    'The sub-provider of for this station. E.g., "FAA," "DOT," etc.',
  ),
  'forecast?': type('string.url').describe(
    'A link to the NWS public forecast zone containing this station.',
  ),
  'county?': type('string.url').describe('A link to the NWS county zone containing this station.'),
  'fireWeatherZone?': type('string.url').describe(
    'A link to the NWS fire weather forecast zone containing this station.',
  ),
  'distance?': QuantitativeValueSchema,
  'bearing?': QuantitativeValueSchema,
  '+': 'reject',
})

export type ObservationStation = typeof ObservationStationSchema.infer

export const ObservationStationGeoJsonSchema = type(GeoJsonFeatureSchema).and(
  type({ 'properties?': ObservationStationSchema }),
)

export type ObservationStationGeoJson = typeof ObservationStationGeoJsonSchema.infer

export const ObservationStationJsonLdSchema = type(ObservationStationSchema).and(
  type({ '@context': JsonLdContextSchema, geometry: GeometryStringSchema }),
)

export type ObservationStationJsonLd = typeof ObservationStationJsonLdSchema.infer

export const ObservationStationCollectionGeoJsonSchema = type(GeoJsonFeatureCollectionSchema).and(
  type({
    'features?': type(type({ 'properties?': ObservationStationSchema })).array(),
    'observationStations?': 'string.url[]',
    'pagination?': PaginationInfoSchema,
  }),
)

export type ObservationStationCollectionGeoJson =
  typeof ObservationStationCollectionGeoJsonSchema.infer

export const ObservationStationCollectionJsonLdSchema = type({
  '@context?': JsonLdContextSchema,
  '@graph?': type(ObservationStationSchema).array(),
  'observationStations?': 'string.url[]',
  'pagination?': PaginationInfoSchema,
  '+': 'reject',
})

export type ObservationStationCollectionJsonLd =
  typeof ObservationStationCollectionJsonLdSchema.infer

export const OfficeBriefingSchema = NWSConnectDocumentMetadataSchema

export type OfficeBriefing = typeof OfficeBriefingSchema.infer

export const OfficeHeadlineSchema = type({
  '@context?': JsonLdContextSchema,
  '@id?': 'string.url',
  'id?': 'string',
  'office?': 'string.url',
  'important?': 'boolean',
  'issuanceTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'link?': 'string.url',
  'name?': 'string',
  'title?': 'string',
  'summary?': 'string | null',
  'content?': 'string',
})

export type OfficeHeadline = typeof OfficeHeadlineSchema.infer

export const OfficeHeadlineCollectionSchema = type({
  '@context': JsonLdContextSchema,
  '@graph': type(OfficeHeadlineSchema).array(),
  '+': 'reject',
})

export type OfficeHeadlineCollection = typeof OfficeHeadlineCollectionSchema.infer

export const OfficeWeatherStorySchema = type(NWSConnectDocumentMetadataSchema).and(
  type({
    'altText?': type('string').describe(
      'Alternative text description of the content of the image for assistive technology.',
    ),
    'order?': type('number.integer >= 1 & number.integer <= 7').describe(
      'The order in which a weather story should be displayed. Unique for each object.',
    ),
  }),
)

export type OfficeWeatherStory = typeof OfficeWeatherStorySchema.infer

export const OfficeWeatherStoryCollectionSchema = type(OfficeWeatherStorySchema).array()

export type OfficeWeatherStoryCollection = typeof OfficeWeatherStoryCollectionSchema.infer

export const RelativeLocationSchema = type({
  'city?': 'string',
  'state?': 'string',
  'distance?': QuantitativeValueSchema,
  'bearing?': QuantitativeValueSchema,
})

export type RelativeLocation = typeof RelativeLocationSchema.infer

export const RelativeLocationGeoJsonSchema = type(GeoJsonFeatureSchema).and(
  type({ 'properties?': RelativeLocationSchema }),
)

export type RelativeLocationGeoJson = typeof RelativeLocationGeoJsonSchema.infer

export const RelativeLocationJsonLdSchema = type(RelativeLocationSchema).and(
  type({ geometry: GeometryStringSchema }),
)

export type RelativeLocationJsonLd = typeof RelativeLocationJsonLdSchema.infer

export const PointSchema = type({
  '@context?': JsonLdContextSchema,
  'geometry?': GeometryStringSchema,
  '@id?': 'string.url',
  '@type?': "'wx:Point'",
  'cwa?': NWSForecastOfficeIdSchema,
  'type?': type("'land' | 'marine'").describe('Whether the specific point is on land or marine'),
  'forecastOffice?': 'string.url',
  'gridId?': NWSForecastOfficeIdSchema,
  'gridX?': 'number.integer >= 0',
  'gridY?': 'number.integer >= 0',
  'forecast?': 'string.url',
  'forecastHourly?': 'string.url',
  'forecastGridData?': 'string.url',
  'observationStations?': 'string.url',
  'relativeLocation?': type(RelativeLocationGeoJsonSchema).or(RelativeLocationJsonLdSchema),
  'forecastZone?': 'string.url',
  'county?': 'string.url',
  'fireWeatherZone?': 'string.url',
  'timeZone?': 'string',
  'radarStation?': 'string',
  'astronomicalData?': AstronomicalDataSchema,
  'nwr?': type({
    'transmitter?': type('string | null').describe('Transmitter callsign'),
    'sameCode?': type('string').describe("The SAME code of this point's county"),
    'areaBroadcast?': type('string.url | null').describe(
      'A link to the area NWR broadcast from this transmitter',
    ),
    'pointBroadcast?': type('string.url | null').describe(
      'A link to the local NWR broadcast for this point',
    ),
  }).describe('NOAA Weather Radio metadata for this point'),
})

export type Point = typeof PointSchema.infer

export const PointGeoJsonSchema = type(GeoJsonFeatureSchema).and(
  type({ 'properties?': PointSchema }),
)

export type PointGeoJson = typeof PointGeoJsonSchema.infer

export const PointJsonLdSchema = type(PointSchema).and(
  type({ '@context': JsonLdContextSchema, geometry: GeometryStringSchema }),
)

export type PointJsonLd = typeof PointJsonLdSchema.infer

export const PointStringSchema = type('string').and(/^(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)$/)

export type PointString = typeof PointStringSchema.infer

export const ProblemDetailSchema = type({
  type: type('string.url').describe(
    'A URI reference (RFC 3986) that identifies the problem type. This is only an identifier and is not necessarily a resolvable URL.\n',
  ),
  title: type('string').describe('A short, human-readable summary of the problem type.'),
  status: type('number >= 100 & number <= 999').describe(
    'The HTTP status code (RFC 7231, Section 6) generated by the origin server for this occurrence of the problem.\n',
  ),
  detail: type('string').describe(
    'A human-readable explanation specific to this occurrence of the problem.',
  ),
  instance: type('string.url').describe(
    'A URI reference (RFC 3986) that identifies the specific occurrence of the problem. This is only an identifier and is not necessarily a resolvable URL.\n',
  ),
  correlationId: type('string').describe(
    'A unique identifier for the request, used for NWS debugging purposes. Please include this identifier with any correspondence to help us investigate your issue.\n',
  ),
  '+': 'delete',
}).describe(
  'Detail about an error. This document conforms to RFC 7807 (Problem Details for HTTP APIs).',
)

export type ProblemDetail = typeof ProblemDetailSchema.infer

export const RegionCodeSchema = type(LandRegionCodeSchema).or(MarineRegionCodeSchema)

export type RegionCode = typeof RegionCodeSchema.infer

export const SigmetSchema = type({
  'id?': 'string.url',
  'issueTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'fir?': 'string | null',
  'atsu?': ATSUIdentifierSchema,
  'sequence?': 'string | null',
  'phenomenon?': 'string.url | null',
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type Sigmet = typeof SigmetSchema.infer

export const SigmetGeoJsonSchema = type(GeoJsonFeatureSchema).and(
  type({ 'properties?': SigmetSchema }),
)

export type SigmetGeoJson = typeof SigmetGeoJsonSchema.infer

export const SigmetCollectionGeoJsonSchema = type(GeoJsonFeatureCollectionSchema).and(
  type({ 'features?': type(SigmetGeoJsonSchema).array() }),
)

export type SigmetCollectionGeoJson = typeof SigmetCollectionGeoJsonSchema.infer

export const SigmetSequenceNumberSchema = type('string')

export type SigmetSequenceNumber = typeof SigmetSequenceNumberSchema.infer

export const TextProductSchema = type({
  '@context?': JsonLdContextSchema,
  '@id?': 'string.url',
  'id?': 'string',
  'wmoCollectiveId?': 'string',
  'issuingOffice?': 'string',
  'issuanceTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'productCode?': 'string',
  'productName?': 'string',
  'productText?': 'string',
  '+': 'reject',
})

export type TextProduct = typeof TextProductSchema.infer

export const TextProductCollectionSchema = type({
  '@context?': JsonLdContextSchema,
  '@graph?': type(TextProductSchema).array(),
  '+': 'reject',
})

export type TextProductCollection = typeof TextProductCollectionSchema.infer

export const TextProductTypeCollectionSchema = type({
  '@context?': JsonLdContextSchema,
  '@graph?': type(type({ productCode: 'string', productName: 'string', '+': 'reject' })).array(),
  '+': 'reject',
})

export type TextProductTypeCollection = typeof TextProductTypeCollectionSchema.infer

export const TextProductLocationCollectionSchema = type({
  '@context?': JsonLdContextSchema,
  'locations?': type({ '[string]': 'string | null' }),
  '+': 'reject',
})

export type TextProductLocationCollection = typeof TextProductLocationCollectionSchema.infer

export const TimeSchema = type('string')
  .and(/^([01][0-9]|2[0-3])[0-5][0-9]$/)
  .describe('A time (in HHMM format). This is always specified in UTC (Zulu) time.')

export type Time = typeof TimeSchema.infer

export const ZoneSchema = type({
  '@context?': JsonLdContextSchema,
  'geometry?': GeometryStringSchema,
  '@id?': 'string.url',
  '@type?': "'wx:Zone'",
  'id?': NWSZoneIDSchema,
  'type?': NWSZoneTypeSchema,
  'name?': 'string',
  'effectiveDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expirationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'state?': type(type(StateTerritoryCodeSchema).or("''")).or('null'),
  'forecastOffice?': 'string.url',
  'gridIdentifier?': 'string',
  'awipsLocationIdentifier?': 'string',
  'cwa?': type(NWSForecastOfficeIdSchema).array(),
  'forecastOffices?': 'string.url[]',
  'timeZone?': 'string[]',
  'observationStations?': 'string.url[]',
  'radarStation?': 'string | null',
  '+': 'reject',
})

export type Zone = typeof ZoneSchema.infer

export const ZoneGeoJsonSchema = type(GeoJsonFeatureSchema).and(type({ 'properties?': ZoneSchema }))

export type ZoneGeoJson = typeof ZoneGeoJsonSchema.infer

export const ZoneJsonLdSchema = ZoneSchema

export type ZoneJsonLd = typeof ZoneJsonLdSchema.infer

export const ZoneCollectionGeoJsonSchema = type(GeoJsonFeatureCollectionSchema).and(
  type({ 'features?': type(type({ 'properties?': ZoneSchema })).array() }),
)

export type ZoneCollectionGeoJson = typeof ZoneCollectionGeoJsonSchema.infer

export const ZoneCollectionJsonLdSchema = type({
  '@context?': JsonLdContextSchema,
  '@graph?': type(ZoneSchema).array(),
  '+': 'reject',
})

export type ZoneCollectionJsonLd = typeof ZoneCollectionJsonLdSchema.infer

export const ZoneForecastSchema = type({
  '@context?': JsonLdContextSchema,
  'geometry?': GeometryStringSchema,
  'zone?': type('string.url').describe('An API link to the zone this forecast is for.'),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time this zone forecast product was published.'),
  'periods?': type(
    type({
      number: type('number.integer').describe('A sequential identifier number.'),
      name: type('string').describe('A textual description of the period.'),
      detailedForecast: type('string').describe('A detailed textual forecast for the period.'),
      '+': 'reject',
    }),
  )
    .array()
    .describe('An array of forecast periods.'),
  '+': 'reject',
}).describe('An object representing a zone area forecast.')

export type ZoneForecast = typeof ZoneForecastSchema.infer

export const ZoneForecastGeoJsonSchema = type(GeoJsonFeatureSchema).and(
  type({ 'properties?': ZoneForecastSchema }),
)

export type ZoneForecastGeoJson = typeof ZoneForecastGeoJsonSchema.infer

export const ZoneForecastJsonLdSchema = ZoneForecastSchema

export type ZoneForecastJsonLd = typeof ZoneForecastJsonLdSchema.infer

export const AlertAreaParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(AreaCodeSchema).array(),
  ),
)
export const AlertCertaintyParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(AlertCertaintySchema).array(),
  ),
)
export const AlertCodeParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(type('string').and(/^\w{3}$/)).array(),
  ),
)
export const AlertEventNameParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(type('string').and(/^[A-Za-z0-9 ]+$/)).array(),
  ),
)
export const AlertMessageTypeParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type("'alert' | 'update' | 'cancel'").array(),
  ),
)
export const AlertPointParamsSchema = PointStringSchema
export const AlertRegionParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(MarineRegionCodeSchema).array(),
  ),
)
export const AlertRegionTypeParamsSchema = type("'land' | 'marine'")
export const AlertSeverityParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(AlertSeveritySchema).array(),
  ),
)
export const AlertStatusParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type("'actual' | 'exercise' | 'system' | 'test' | 'draft'").array(),
  ),
)
export const AlertUrgencyParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(AlertUrgencySchema).array(),
  ),
)
export const AlertZoneParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(NWSZoneIDSchema).array(),
  ),
)
export const ATSUIdentifierParamsSchema = ATSUIdentifierSchema
export const CallSignParamsSchema = type('string')
export const DateParamsSchema = DateSchema
export const GridpointForecastFeatureFlagsParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type("'forecast_temperature_qv' | 'forecast_wind_speed_qv'").array(),
  ),
)
export const GridpointForecastUnitsParamsSchema = GridpointForecastUnitsSchema
export const GridpointWFOParamsSchema = NWSForecastOfficeIdSchema
export const GridpointXParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 0')
export const GridpointYParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 0')
export const LatitudeParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  })
  .to('number >= -90 & number <= 90 & number % 0.0001')
export const LongitudeParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  })
  .to('number >= -180 & number <= 180 & number % 0.0001')
export const LimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 500')
export const NWSCenterWeatherServiceUnitIdParamsSchema = NWSCenterWeatherServiceUnitIdSchema
export const NWSOfficeIdParamsSchema = NWSOfficeIdSchema
export const NWSZoneIdParamsSchema = NWSZoneIDSchema
export const ObservationStationIdParamsSchema = type('string')
export const PaginationCursorParamsSchema = type('string')
export const QueryDateParamsSchema = DateSchema
export const QueryStartTimeParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const QueryEndTimeParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const SigmetSequenceNumberParamsSchema = SigmetSequenceNumberSchema
export const TimeParamsSchema = TimeSchema

export const CorrelationIdHeaderSchema = type('string')
export const RequestIdHeaderSchema = type('string')
export const ServerIdHeaderSchema = type('string')
export const XApiKeyHeaderSchema = type('string')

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
  query: {
    '~standard': type({
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'actual' | 'exercise' | 'system' | 'test' | 'draft'").array(),
      ),
      'message_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'alert' | 'update' | 'cancel'").array(),
      ),
      'event?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type('string').and(/^[A-Za-z0-9 ]+$/)).array(),
      ),
      'code?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type('string').and(/^\w{3}$/)).array(),
      ),
      'area?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AreaCodeSchema).array(),
      ),
      'point?': PointStringSchema,
      'region?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(MarineRegionCodeSchema).array(),
      ),
      'region_type?': "'land' | 'marine'",
      'zone?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(NWSZoneIDSchema).array(),
      ),
      'urgency?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AlertUrgencySchema).array(),
      ),
      'severity?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AlertSeveritySchema).array(),
      ),
      'certainty?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AlertCertaintySchema).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'cursor?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(AlertCollectionGeoJsonSchema).or(AlertCollectionJsonLdSchema)['~standard'],
  },
})

export const getAlertsActiveHandler = defineHandler({
  query: {
    '~standard': type({
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'actual' | 'exercise' | 'system' | 'test' | 'draft'").array(),
      ),
      'message_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'alert' | 'update' | 'cancel'").array(),
      ),
      'event?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type('string').and(/^[A-Za-z0-9 ]+$/)).array(),
      ),
      'code?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type('string').and(/^\w{3}$/)).array(),
      ),
      'area?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AreaCodeSchema).array(),
      ),
      'point?': PointStringSchema,
      'region?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(MarineRegionCodeSchema).array(),
      ),
      'region_type?': "'land' | 'marine'",
      'zone?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(NWSZoneIDSchema).array(),
      ),
      'urgency?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AlertUrgencySchema).array(),
      ),
      'severity?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AlertSeveritySchema).array(),
      ),
      'certainty?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AlertCertaintySchema).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(ActiveAlertCollectionGeoJsonSchema).or(ActiveAlertCollectionJsonLdSchema)[
      '~standard'
    ],
  },
})

export const getAlertsActiveCountHandler = defineHandler({
  response: {
    '~standard': type({
      'total?': type('number.integer >= 0').describe('The total number of active alerts'),
      'land?': type('number.integer >= 0').describe(
        'The total number of active alerts affecting land zones',
      ),
      'marine?': type('number.integer >= 0').describe(
        'The total number of active alerts affecting marine zones',
      ),
      'regions?': type({ '[string]': 'number.integer >= 1' }).describe(
        'Active alerts by marine region',
      ),
      'areas?': type({ '[string]': 'number.integer >= 1' }).describe(
        'Active alerts by area (state/territory)',
      ),
      'zones?': type({ '[string]': 'number.integer >= 1' }).describe(
        'Active alerts by NWS public zone or county code',
      ),
    })['~standard'],
  },
})

export const getAlertsActiveZoneZoneIdHandler = defineHandler({
  param: { '~standard': type({ zoneId: NWSZoneIDSchema })['~standard'] },
  response: {
    '~standard': type(ActiveAlertCollectionGeoJsonSchema).or(ActiveAlertCollectionJsonLdSchema)[
      '~standard'
    ],
  },
})

export const getAlertsActiveAreaAreaHandler = defineHandler({
  param: { '~standard': type({ area: AreaCodeSchema })['~standard'] },
  response: {
    '~standard': type(ActiveAlertCollectionGeoJsonSchema).or(ActiveAlertCollectionJsonLdSchema)[
      '~standard'
    ],
  },
})

export const getAlertsActiveRegionRegionHandler = defineHandler({
  param: { '~standard': type({ region: MarineRegionCodeSchema })['~standard'] },
  response: {
    '~standard': type(ActiveAlertCollectionGeoJsonSchema).or(ActiveAlertCollectionJsonLdSchema)[
      '~standard'
    ],
  },
})

export const getAlertsTypesHandler = defineHandler({
  response: {
    '~standard': type({
      'eventTypes?': type('string[]').describe('A list of recognized event types'),
    })['~standard'],
  },
})

export const getAlertsIdHandler = defineHandler({
  param: { '~standard': type({ id: AlertIdSchema })['~standard'] },
  response: { '~standard': type(AlertGeoJsonSchema).or(AlertJsonLdSchema)['~standard'] },
})

export const getAviationCwsusCwsuIdHandler = defineHandler({
  param: { '~standard': type({ cwsuId: NWSCenterWeatherServiceUnitIdSchema })['~standard'] },
  response: { '~standard': OfficeSchema['~standard'] },
})

export const getAviationCwsusCwsuIdCwasHandler = defineHandler({
  param: { '~standard': type({ cwsuId: NWSCenterWeatherServiceUnitIdSchema })['~standard'] },
  response: { '~standard': CenterWeatherAdvisoryCollectionGeoJsonSchema['~standard'] },
})

export const getAviationCwsusCwsuIdCwasDateSequenceHandler = defineHandler({
  param: {
    '~standard': type({
      cwsuId: NWSCenterWeatherServiceUnitIdSchema,
      date: DateSchema,
      sequence: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 100'),
    })['~standard'],
  },
  response: { '~standard': CenterWeatherAdvisoryGeoJsonSchema['~standard'] },
})

export const getAviationSigmetsHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'date?': DateSchema,
      'atsu?': ATSUIdentifierSchema,
      'sequence?': SigmetSequenceNumberSchema,
    })['~standard'],
  },
  response: { '~standard': SigmetCollectionGeoJsonSchema['~standard'] },
})

export const getAviationSigmetsAtsuHandler = defineHandler({
  param: { '~standard': type({ atsu: ATSUIdentifierSchema })['~standard'] },
  response: { '~standard': SigmetCollectionGeoJsonSchema['~standard'] },
})

export const getAviationSigmetsAtsuDateHandler = defineHandler({
  param: { '~standard': type({ atsu: ATSUIdentifierSchema, date: DateSchema })['~standard'] },
  response: { '~standard': SigmetCollectionGeoJsonSchema['~standard'] },
})

export const getAviationSigmetsAtsuDateTimeHandler = defineHandler({
  param: {
    '~standard': type({ atsu: ATSUIdentifierSchema, date: DateSchema, time: TimeSchema })[
      '~standard'
    ],
  },
  response: { '~standard': SigmetGeoJsonSchema['~standard'] },
})

export const getGlossaryHandler = defineHandler({
  response: {
    '~standard': type({
      '@context?': JsonLdContextSchema,
      'glossary?': type(
        type({
          'term?': type('string').describe('The term being defined'),
          'definition?': type('string').describe('A definition for the term'),
        }),
      )
        .array()
        .describe('A list of glossary terms'),
    })['~standard'],
  },
})

export const getGridpointsWfoXYHandler = defineHandler({
  param: {
    '~standard': type({
      wfo: NWSForecastOfficeIdSchema,
      x: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      y: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': type(GridpointGeoJsonSchema).or(GridpointSchema)['~standard'] },
})

export const getGridpointsWfoXYForecastHandler = defineHandler({
  param: {
    '~standard': type({
      wfo: NWSForecastOfficeIdSchema,
      x: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      y: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  query: { '~standard': type({ 'units?': GridpointForecastUnitsSchema })['~standard'] },
  header: {
    '~standard': type({
      'feature-flags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'forecast_temperature_qv' | 'forecast_wind_speed_qv'").array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(Gridpoint12hForecastGeoJsonSchema).or(Gridpoint12hForecastJsonLdSchema)[
      '~standard'
    ],
  },
})

export const getGridpointsWfoXYForecastHourlyHandler = defineHandler({
  param: {
    '~standard': type({
      wfo: NWSForecastOfficeIdSchema,
      x: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      y: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  query: { '~standard': type({ 'units?': GridpointForecastUnitsSchema })['~standard'] },
  header: {
    '~standard': type({
      'feature-flags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'forecast_temperature_qv' | 'forecast_wind_speed_qv'").array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(GridpointHourlyForecastGeoJsonSchema).or(GridpointHourlyForecastJsonLdSchema)[
      '~standard'
    ],
  },
})

export const getGridpointsWfoXYStationsHandler = defineHandler({
  param: {
    '~standard': type({
      wfo: NWSForecastOfficeIdSchema,
      x: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      y: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
    })['~standard'],
  },
  response: {
    '~standard': type(ObservationStationCollectionGeoJsonSchema).or(
      ObservationStationCollectionJsonLdSchema,
    )['~standard'],
  },
})

export const getIconsSetTimeOfDayFirstHandler = defineHandler({
  param: {
    '~standard': type({ set: 'string', timeOfDay: 'string', first: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'size?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type("'small' | 'medium' | 'large'"),
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 10 & number.integer <= 500'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'fontsize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2 & number.integer <= 24'),
    })['~standard'],
  },
})

export const getIconsSetTimeOfDayFirstSecondHandler = defineHandler({
  param: {
    '~standard': type({ set: 'string', timeOfDay: 'string', first: 'string', second: 'string' })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'size?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type("'small' | 'medium' | 'large'"),
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 10 & number.integer <= 500'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'fontsize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2 & number.integer <= 24'),
    })['~standard'],
  },
})

export const getIconsHandler = defineHandler({
  response: {
    '~standard': type({
      '@context?': JsonLdContextSchema,
      icons: type({ '[string]': type({ description: 'string', '+': 'reject' }) }),
      '+': 'reject',
    })['~standard'],
  },
})

export const getThumbnailsSatelliteAreaHandler = defineHandler({
  param: { '~standard': type({ area: "'a' | 'e' | 'g' | 'h' | 'p' | 's' | 'w'" })['~standard'] },
})

export const getStationsStationIdObservationsHandler = defineHandler({
  param: { '~standard': type({ stationId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
    })['~standard'],
  },
  response: {
    '~standard': type(ObservationCollectionGeoJsonSchema).or(ObservationCollectionJsonLdSchema)[
      '~standard'
    ],
  },
})

export const getStationsStationIdObservationsLatestHandler = defineHandler({
  param: { '~standard': type({ stationId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'require_qc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(ObservationGeoJsonSchema).or(ObservationSchema)['~standard'] },
})

export const getStationsStationIdObservationsTimeHandler = defineHandler({
  param: {
    '~standard': type({
      stationId: 'string',
      time: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': type(ObservationGeoJsonSchema).or(ObservationSchema)['~standard'] },
})

export const getStationsStationIdTafsHandler = defineHandler({
  param: { '~standard': type({ stationId: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getStationsStationIdTafsDateTimeHandler = defineHandler({
  param: {
    '~standard': type({ stationId: 'string', date: DateSchema, time: TimeSchema })['~standard'],
  },
})

export const getStationsHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'state?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AreaCodeSchema).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'cursor?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(ObservationStationCollectionGeoJsonSchema).or(
      ObservationStationCollectionJsonLdSchema,
    )['~standard'],
  },
})

export const getStationsStationIdHandler = defineHandler({
  param: { '~standard': type({ stationId: 'string' })['~standard'] },
  response: {
    '~standard': type(ObservationStationGeoJsonSchema).or(ObservationStationJsonLdSchema)[
      '~standard'
    ],
  },
})

export const getOfficesOfficeIdHandler = defineHandler({
  param: { '~standard': type({ officeId: NWSOfficeIdSchema })['~standard'] },
  response: { '~standard': OfficeSchema['~standard'] },
})

export const getOfficesOfficeIdBriefingHandler = defineHandler({
  param: { '~standard': type({ officeId: NWSOfficeIdSchema })['~standard'] },
  response: { '~standard': NWSConnectDocumentMetadataSchema['~standard'] },
})

export const getOfficesOfficeIdBriefingDownloadLatestHandler = defineHandler({
  param: { '~standard': type({ officeId: NWSOfficeIdSchema })['~standard'] },
})

export const getOfficesOfficeIdBriefingDownloadBriefingIdHandler = defineHandler({
  param: { '~standard': type({ officeId: NWSOfficeIdSchema, briefingId: 'string' })['~standard'] },
})

export const getOfficesOfficeIdHeadlinesHeadlineIdHandler = defineHandler({
  param: { '~standard': type({ officeId: NWSOfficeIdSchema, headlineId: 'string' })['~standard'] },
  response: { '~standard': OfficeHeadlineSchema['~standard'] },
})

export const getOfficesOfficeIdHeadlinesHandler = defineHandler({
  param: { '~standard': type({ officeId: NWSOfficeIdSchema })['~standard'] },
  response: { '~standard': OfficeHeadlineCollectionSchema['~standard'] },
})

export const getOfficesOfficeIdWeatherstoriesHandler = defineHandler({
  param: { '~standard': type({ officeId: NWSOfficeIdSchema })['~standard'] },
  response: { '~standard': OfficeWeatherStoryCollectionSchema['~standard'] },
})

export const getOfficesOfficeIdWeatherstoriesDownloadImageIdHandler = defineHandler({
  param: { '~standard': type({ officeId: NWSOfficeIdSchema, imageId: 'string' })['~standard'] },
})

export const getPointsLatitudeLongitudeHandler = defineHandler({
  param: {
    '~standard': type({
      latitude: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= -90 & number <= 90 & number % 0.0001'),
      longitude: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= -180 & number <= 180 & number % 0.0001'),
    })['~standard'],
  },
  response: { '~standard': type(PointGeoJsonSchema).or(PointJsonLdSchema)['~standard'] },
})

export const getPointsLatitudeLongitudeRadioHandler = defineHandler({
  param: {
    '~standard': type({
      latitude: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= -90 & number <= 90 & number % 0.0001'),
      longitude: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= -180 & number <= 180 & number % 0.0001'),
    })['~standard'],
  },
})

export const getPointsLatitudeLongitudeStationsHandler = defineHandler({
  param: {
    '~standard': type({
      latitude: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= -90 & number <= 90 & number % 0.0001'),
      longitude: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= -180 & number <= 180 & number % 0.0001'),
    })['~standard'],
  },
})

export const getRadarServersHandler = defineHandler({
  query: { '~standard': type({ 'reportingHost?': 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRadarServersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'reportingHost?': 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRadarSpgdsHandler = defineHandler({
  query: { '~standard': type({ 'published?': ISO8601IntervalSchema })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRadarStationsHandler = defineHandler({
  query: {
    '~standard': type({
      'stationType?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type('string').and(/^[A-Za-z0-9-]+$/)).array(),
      ),
      'reportingHost?': 'string',
      'host?': 'string',
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRadarStationsStationIdHandler = defineHandler({
  param: { '~standard': type({ stationId: 'string' })['~standard'] },
  query: { '~standard': type({ 'reportingHost?': 'string', 'host?': 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRadarStationsStationIdAlarmsHandler = defineHandler({
  param: { '~standard': type({ stationId: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRadarQueuesHostHandler = defineHandler({
  param: { '~standard': type({ host: "'rds' | 'tds'" })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'arrived?': ISO8601IntervalSchema,
      'created?': ISO8601IntervalSchema,
      'published?': ISO8601IntervalSchema,
      'station?': 'string',
      'type?': 'string',
      'feed?': 'string',
      'resolution?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRadarProfilersStationIdHandler = defineHandler({
  param: { '~standard': type({ stationId: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'time?': ISO8601IntervalSchema, 'interval?': ISO8601DurationSchema })[
      '~standard'
    ],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRadioHandler = defineHandler({
  query: { '~standard': type({ 'cursor?': 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRadioCallSignHandler = defineHandler({
  param: { '~standard': type({ callSign: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRadioCallSignBroadcastHandler = defineHandler({
  param: { '~standard': type({ callSign: 'string' })['~standard'] },
})

export const getProductsHandler = defineHandler({
  query: {
    '~standard': type({
      'location?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'office?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type('string').and(/^[A-Z]{4}$/)).array(),
      ),
      'wmoid?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type('string').and(/^[A-Z]{4}\d{2}$/)).array(),
      ),
      'type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type('string').and(/^\w{3}$/)).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
    })['~standard'],
  },
  response: { '~standard': TextProductCollectionSchema['~standard'] },
})

export const getProductsLocationsHandler = defineHandler({
  response: { '~standard': TextProductLocationCollectionSchema['~standard'] },
})

export const getProductsTypesHandler = defineHandler({
  response: { '~standard': TextProductTypeCollectionSchema['~standard'] },
})

export const getProductsProductIdHandler = defineHandler({
  param: { '~standard': type({ productId: 'string' })['~standard'] },
  response: { '~standard': TextProductSchema['~standard'] },
})

export const getProductsTypesTypeIdHandler = defineHandler({
  param: { '~standard': type({ typeId: 'string' })['~standard'] },
  response: { '~standard': TextProductCollectionSchema['~standard'] },
})

export const getProductsTypesTypeIdLocationsHandler = defineHandler({
  param: { '~standard': type({ typeId: 'string' })['~standard'] },
  response: { '~standard': TextProductLocationCollectionSchema['~standard'] },
})

export const getProductsLocationsLocationIdTypesHandler = defineHandler({
  param: { '~standard': type({ locationId: 'string' })['~standard'] },
  response: { '~standard': TextProductTypeCollectionSchema['~standard'] },
})

export const getProductsTypesTypeIdLocationsLocationIdHandler = defineHandler({
  param: { '~standard': type({ typeId: 'string', locationId: 'string' })['~standard'] },
  response: { '~standard': TextProductCollectionSchema['~standard'] },
})

export const getProductsTypesTypeIdLocationsLocationIdLatestHandler = defineHandler({
  param: { '~standard': type({ typeId: 'string', locationId: 'string' })['~standard'] },
  response: { '~standard': TextProductSchema['~standard'] },
})

export const getZonesHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(NWSZoneIDSchema).array(),
      ),
      'area?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AreaCodeSchema).array(),
      ),
      'region?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(RegionCodeSchema).array(),
      ),
      'type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(NWSZoneTypeSchema).array(),
      ),
      'point?': PointStringSchema,
      'include_geometry?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'effective?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(ZoneCollectionGeoJsonSchema).or(ZoneCollectionJsonLdSchema)['~standard'],
  },
})

export const getZonesTypeHandler = defineHandler({
  param: { '~standard': type({ type: NWSZoneTypeSchema })['~standard'] },
  query: {
    '~standard': type({
      'id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(NWSZoneIDSchema).array(),
      ),
      'area?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AreaCodeSchema).array(),
      ),
      'region?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(RegionCodeSchema).array(),
      ),
      'type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(NWSZoneTypeSchema).array(),
      ),
      'point?': PointStringSchema,
      'include_geometry?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'effective?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(ZoneCollectionGeoJsonSchema).or(ZoneCollectionJsonLdSchema)['~standard'],
  },
})

export const getZonesTypeZoneIdHandler = defineHandler({
  param: { '~standard': type({ type: NWSZoneTypeSchema, zoneId: NWSZoneIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'effective?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': type(ZoneGeoJsonSchema).or(ZoneSchema)['~standard'] },
})

export const getZonesTypeZoneIdForecastHandler = defineHandler({
  param: { '~standard': type({ type: 'string', zoneId: NWSZoneIDSchema })['~standard'] },
  response: { '~standard': type(ZoneForecastGeoJsonSchema).or(ZoneForecastSchema)['~standard'] },
})

export const getZonesTypeZoneIdRadioHandler = defineHandler({
  param: { '~standard': type({ type: "'county'", zoneId: NWSZoneIDSchema })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getZonesForecastZoneIdObservationsHandler = defineHandler({
  param: { '~standard': type({ zoneId: NWSZoneIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
    })['~standard'],
  },
  response: {
    '~standard': type(ObservationCollectionGeoJsonSchema).or(ObservationCollectionJsonLdSchema)[
      '~standard'
    ],
  },
})

export const getZonesForecastZoneIdStationsHandler = defineHandler({
  param: { '~standard': type({ zoneId: NWSZoneIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'cursor?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(ObservationStationCollectionGeoJsonSchema).or(
      ObservationStationCollectionJsonLdSchema,
    )['~standard'],
  },
})
