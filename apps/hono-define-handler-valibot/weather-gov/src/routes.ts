import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AlertIdSchema = v.pipe(
  v.string(),
  v.description('The identifier of the alert message.'),
)

export type AlertId = v.InferOutput<typeof AlertIdSchema>

export const NWSZoneIDSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(A[KLMNRSZ]|C[AOT]|D[CE]|F[LM]|G[AMU]|I[ADLN]|K[SY]|L[ACEHMOS]|M[ADEHINOPST]|N[CDEHJMVY]|O[HKR]|P[AHKMRSWZ]|S[CDL]|T[NX]|UT|V[AIT]|W[AIVY]|[HR]I)[CZ]\d{3}$/,
    ),
  ),
  v.description(
    'UGC identifier for a NWS forecast zone or county.\nThe first two letters will correspond to either a state code or marine area code (see #/components/schemas/StateTerritoryCode and #/components/schemas/MarineAreaCode for lists of valid letter combinations).\nThe third letter will be Z for public/fire zone or C for county.\n',
  ),
)

export type NWSZoneID = v.InferOutput<typeof NWSZoneIDSchema>

export const AlertStatusSchema = v.picklist(['Actual', 'Exercise', 'System', 'Test', 'Draft'])

export type AlertStatus = v.InferOutput<typeof AlertStatusSchema>

export const AlertMessageTypeSchema = v.picklist(['Alert', 'Update', 'Cancel', 'Ack', 'Error'])

export type AlertMessageType = v.InferOutput<typeof AlertMessageTypeSchema>

export const AlertSeveritySchema = v.picklist(['Extreme', 'Severe', 'Moderate', 'Minor', 'Unknown'])

export type AlertSeverity = v.InferOutput<typeof AlertSeveritySchema>

export const AlertCertaintySchema = v.picklist([
  'Observed',
  'Likely',
  'Possible',
  'Unlikely',
  'Unknown',
])

export type AlertCertainty = v.InferOutput<typeof AlertCertaintySchema>

export const AlertUrgencySchema = v.picklist(['Immediate', 'Expected', 'Future', 'Past', 'Unknown'])

export type AlertUrgency = v.InferOutput<typeof AlertUrgencySchema>

export const AlertSchema = v.pipe(
  v.partial(
    v.object({
      id: AlertIdSchema,
      areaDesc: v.pipe(
        v.string(),
        v.description('A textual description of the area affected by the alert.'),
      ),
      geocode: v.pipe(
        v.partial(
          v.object({
            UGC: v.pipe(
              v.array(NWSZoneIDSchema),
              v.description('A list of NWS public zone or county identifiers.'),
            ),
            SAME: v.pipe(
              v.array(v.pipe(v.string(), v.regex(/^\d{6}$/))),
              v.description(
                'A list of SAME (Specific Area Message Encoding) codes for affected counties.',
              ),
            ),
          }),
        ),
        v.description('Lists of codes for NWS public zones and counties affected by the alert.'),
      ),
      affectedZones: v.pipe(
        v.array(v.pipe(v.string(), v.url())),
        v.description(
          'An array of API links for zones affected by the alert. This is an API-specific extension field and is not part of the CAP specification.\n',
        ),
      ),
      references: v.pipe(
        v.array(
          v.partial(
            v.object({
              '@id': v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('An API link to the prior alert.'),
              ),
              identifier: AlertIdSchema,
              sender: v.pipe(v.string(), v.description('The sender of the prior alert.')),
              sent: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The time the prior alert was sent.'),
              ),
            }),
          ),
        ),
        v.description('A list of prior alerts that this alert updates or replaces.'),
      ),
      sent: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time of the origination of the alert message.'),
      ),
      effective: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The effective time of the information of the alert message.'),
      ),
      onset: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The expected time of the beginning of the subject event of the alert message.',
        ),
      ),
      expires: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The expiry time of the information of the alert message.'),
      ),
      ends: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The expected end time of the subject event of the alert message.'),
      ),
      status: AlertStatusSchema,
      messageType: AlertMessageTypeSchema,
      category: v.pipe(
        v.picklist([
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
        ]),
        v.description('The code denoting the category of the subject event of the alert message.'),
      ),
      severity: AlertSeveritySchema,
      certainty: AlertCertaintySchema,
      urgency: AlertUrgencySchema,
      event: v.pipe(
        v.string(),
        v.description('The text denoting the type of the subject event of the alert message.'),
      ),
      sender: v.pipe(v.string(), v.description('Email address of the NWS webmaster.')),
      senderName: v.pipe(
        v.string(),
        v.description('The text naming the originator of the alert message.'),
      ),
      headline: v.pipe(
        v.nullable(v.string()),
        v.description('The text headline of the alert message.'),
      ),
      description: v.pipe(
        v.string(),
        v.description('The text describing the subject event of the alert message.'),
      ),
      instruction: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The text describing the recommended action to be taken by recipients of the alert message.\n',
        ),
      ),
      note: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The text note accompanying the alert message. Per CAP spec, this should accompany alerts with a status of "Test".\n',
        ),
      ),
      response: v.pipe(
        v.picklist([
          'Shelter',
          'Evacuate',
          'Prepare',
          'Execute',
          'Avoid',
          'Monitor',
          'Assess',
          'AllClear',
          'None',
        ]),
        v.description(
          'The code denoting the type of action recommended for the target audience.\nThis corresponds to responseType in the CAP specification.\n',
        ),
      ),
      parameters: v.pipe(
        v.record(v.string(), v.array(v.any())),
        v.description(
          'System-specific additional parameters associated with the alert message.\nThe keys in this object correspond to parameter definitions in the NWS CAP specification.\n',
        ),
      ),
      scope: v.pipe(
        v.picklist(['Public', 'Restricted', 'Private']),
        v.description('The code denoting the intended distribution of the alert message.'),
      ),
      code: v.pipe(
        v.string(),
        v.description('The code denoting the special handling of the alert message.'),
      ),
      language: v.pipe(
        v.string(),
        v.description(
          'The code denoting the language of the info sub-element of the alert message.',
        ),
      ),
      web: v.pipe(
        v.string(),
        v.description(
          'The identifier of the hyperlink associating additional information within the alert message.',
        ),
      ),
      eventCode: v.pipe(
        v.record(v.string(), v.array(v.any())),
        v.description(
          'System-specific code identifiying the event type of the alert message The keys in this object correspond to eventCode definitions in the NWS CAP specification.\n',
        ),
      ),
    }),
  ),
  v.description(
    'An object representing a public alert message.\nUnless otherwise noted, the fields in this object correspond to the National Weather Service CAP v1.2 specification, which extends the OASIS Common Alerting Protocol (CAP) v1.2 specification and USA Integrated Public Alert and Warning System (IPAWS) Profile v1.0. Refer to this documentation for more complete information.\nhttp://docs.oasis-open.org/emergency/cap/v1.2/CAP-v1.2-os.html http://docs.oasis-open.org/emergency/cap/v1.2/ipaws-profile/v1.0/cs01/cap-v1.2-ipaws-profile-cs01.html https://vlab.noaa.gov/web/nws-common-alerting-protocol/cap-documentation\n',
  ),
)

export type Alert = v.InferOutput<typeof AlertSchema>

export const ActiveAlertCollectionSchema = v.partial(
  v.object({
    title: v.pipe(v.string(), v.description('A title describing the alert collection')),
    updated: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The last time a change occurred to this collection'),
    ),
  }),
)

export type ActiveAlertCollection = v.InferOutput<typeof ActiveAlertCollectionSchema>

export const PaginationInfoSchema = v.pipe(
  v.strictObject({
    next: v.pipe(v.pipe(v.string(), v.url()), v.description('A link to the next page of records')),
  }),
  v.description('Links for retrieving more data from paged data sets'),
)

export type PaginationInfo = v.InferOutput<typeof PaginationInfoSchema>

export const AlertCollectionSchema = v.partial(
  v.object({
    title: v.pipe(v.string(), v.description('A title describing the alert collection')),
    updated: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The last time a change occurred to this collection'),
    ),
    pagination: PaginationInfoSchema,
  }),
)

export type AlertCollection = v.InferOutput<typeof AlertCollectionSchema>

export const JsonLdContextSchema = v.union([v.array(v.any()), v.object({})])

export type JsonLdContext = v.InferOutput<typeof JsonLdContextSchema>

export const GeoJsonCoordinateSchema = v.pipe(
  v.pipe(v.array(v.number()), v.minLength(2)),
  v.description(
    'A GeoJSON coordinate. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
  ),
)

export type GeoJsonCoordinate = v.InferOutput<typeof GeoJsonCoordinateSchema>

export const GeoJsonBoundingBoxSchema = v.pipe(
  v.pipe(v.array(v.number()), v.minLength(4)),
  v.description(
    'A GeoJSON bounding box. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
  ),
)

export type GeoJsonBoundingBox = v.InferOutput<typeof GeoJsonBoundingBoxSchema>

export const GeoJsonLineStringSchema = v.pipe(
  v.pipe(v.array(GeoJsonCoordinateSchema), v.minLength(2)),
  v.description(
    'A GeoJSON line string. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
  ),
)

export type GeoJsonLineString = v.InferOutput<typeof GeoJsonLineStringSchema>

export const GeoJsonPolygonSchema = v.pipe(
  v.array(v.pipe(v.array(GeoJsonCoordinateSchema), v.minLength(4))),
  v.description(
    'A GeoJSON polygon. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
  ),
)

export type GeoJsonPolygon = v.InferOutput<typeof GeoJsonPolygonSchema>

export const GeoJsonGeometrySchema = v.pipe(
  v.union([
    v.object({
      type: v.literal('Point'),
      coordinates: GeoJsonCoordinateSchema,
      bbox: v.optional(GeoJsonBoundingBoxSchema),
    }),
    v.object({
      type: v.literal('LineString'),
      coordinates: GeoJsonLineStringSchema,
      bbox: v.optional(GeoJsonBoundingBoxSchema),
    }),
    v.object({
      type: v.literal('Polygon'),
      coordinates: GeoJsonPolygonSchema,
      bbox: v.optional(GeoJsonBoundingBoxSchema),
    }),
    v.object({
      type: v.literal('MultiPoint'),
      coordinates: v.array(GeoJsonCoordinateSchema),
      bbox: v.optional(GeoJsonBoundingBoxSchema),
    }),
    v.object({
      type: v.literal('MultiLineString'),
      coordinates: v.array(GeoJsonLineStringSchema),
      bbox: v.optional(GeoJsonBoundingBoxSchema),
    }),
    v.object({
      type: v.literal('MultiPolygon'),
      coordinates: v.array(GeoJsonPolygonSchema),
      bbox: v.optional(GeoJsonBoundingBoxSchema),
    }),
    v.null(),
  ]),
  v.description(
    'A GeoJSON geometry object. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
  ),
)

export type GeoJsonGeometry = v.InferOutput<typeof GeoJsonGeometrySchema>

export const GeoJsonFeatureSchema = v.pipe(
  v.strictObject({
    '@context': v.optional(JsonLdContextSchema),
    id: v.optional(v.pipe(v.string(), v.url())),
    type: v.literal('Feature'),
    geometry: GeoJsonGeometrySchema,
    properties: v.object({}),
  }),
  v.description(
    'A GeoJSON feature. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
  ),
)

export type GeoJsonFeature = v.InferOutput<typeof GeoJsonFeatureSchema>

export const GeoJsonFeatureCollectionSchema = v.pipe(
  v.object({
    '@context': v.optional(JsonLdContextSchema),
    type: v.literal('FeatureCollection'),
    features: v.array(GeoJsonFeatureSchema),
  }),
  v.description(
    'A GeoJSON feature collection. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
  ),
)

export type GeoJsonFeatureCollection = v.InferOutput<typeof GeoJsonFeatureCollectionSchema>

export const ActiveAlertCollectionGeoJsonSchema = v.intersect([
  GeoJsonFeatureCollectionSchema,
  v.partial(v.object({ features: v.array(v.partial(v.object({ properties: AlertSchema }))) })),
  ActiveAlertCollectionSchema,
])

export type ActiveAlertCollectionGeoJson = v.InferOutput<typeof ActiveAlertCollectionGeoJsonSchema>

export const AlertCollectionGeoJsonSchema = v.intersect([
  GeoJsonFeatureCollectionSchema,
  v.partial(v.object({ features: v.array(v.partial(v.object({ properties: AlertSchema }))) })),
  AlertCollectionSchema,
])

export type AlertCollectionGeoJson = v.InferOutput<typeof AlertCollectionGeoJsonSchema>

export const ActiveAlertCollectionJsonLdSchema = v.intersect([
  ActiveAlertCollectionSchema,
  v.partial(v.object({ '@context': JsonLdContextSchema, '@graph': v.array(AlertSchema) })),
])

export type ActiveAlertCollectionJsonLd = v.InferOutput<typeof ActiveAlertCollectionJsonLdSchema>

export const AlertCollectionJsonLdSchema = v.intersect([
  AlertCollectionSchema,
  v.partial(v.object({ '@context': JsonLdContextSchema, '@graph': v.array(AlertSchema) })),
])

export type AlertCollectionJsonLd = v.InferOutput<typeof AlertCollectionJsonLdSchema>

export const AlertCapSchema = v.object({})

export type AlertCap = v.InferOutput<typeof AlertCapSchema>

export const AlertGeoJsonSchema = v.intersect([
  GeoJsonFeatureSchema,
  v.partial(v.object({ properties: AlertSchema })),
])

export type AlertGeoJson = v.InferOutput<typeof AlertGeoJsonSchema>

export const AlertJsonLdSchema = v.partial(v.object({ '@graph': v.array(AlertSchema) }))

export type AlertJsonLd = v.InferOutput<typeof AlertJsonLdSchema>

export const AlertXMLParameterSchema = v.partial(
  v.object({ valueName: v.string(), value: v.string() }),
)

export type AlertXMLParameter = v.InferOutput<typeof AlertXMLParameterSchema>

export const AlertAtomEntrySchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      updated: v.string(),
      published: v.string(),
      author: v.partial(v.object({ name: v.string() })),
      summary: v.string(),
      event: v.string(),
      sent: v.string(),
      effective: v.string(),
      expires: v.string(),
      status: v.string(),
      msgType: v.string(),
      category: v.string(),
      urgency: v.string(),
      severity: v.string(),
      certainty: v.string(),
      areaDesc: v.string(),
      polygon: v.string(),
      geocode: v.array(AlertXMLParameterSchema),
      parameter: v.array(AlertXMLParameterSchema),
    }),
  ),
  v.description('An alert entry in an Atom feed'),
)

export type AlertAtomEntry = v.InferOutput<typeof AlertAtomEntrySchema>

export const AlertAtomFeedSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      generator: v.string(),
      updated: v.string(),
      author: v.partial(v.object({ name: v.string() })),
      title: v.string(),
      entry: v.array(AlertAtomEntrySchema),
    }),
  ),
  v.description('An alert feed in Atom format'),
)

export type AlertAtomFeed = v.InferOutput<typeof AlertAtomFeedSchema>

export const StateTerritoryCodeSchema = v.picklist([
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

export type StateTerritoryCode = v.InferOutput<typeof StateTerritoryCodeSchema>

export const MarineAreaCodeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'Marine area code as defined in NWS Directive 10-302:\n* AM: Western North Atlantic Ocean and along U.S. East Coast south of Currituck Beach Light NC following the coastline into Gulf of Mexico to Ocean Reef FL including the Caribbean\n* AN: Western North Atlantic Ocean and along U.S. East Coast from Canadian border south to Currituck Beach Light NC\n* GM: Gulf of Mexico and along the U.S. Gulf Coast from the Mexican border to Ocean Reef FL\n* LC: Lake St. Clair\n* LE: Lake Erie\n* LH: Lake Huron\n* LM: Lake Michigan\n* LO: Lake Ontario\n* LS: Lake Superior\n* PH: Central Pacific Ocean including Hawaiian waters\n* PK: North Pacific Ocean near Alaska and along Alaska coastline including the Bering Sea and the Gulf of Alaska\n* PM: Western Pacific Ocean including Mariana Island waters\n* PS: South Central Pacific Ocean including American Samoa waters\n* PZ: Eastern North Pacific Ocean and along U.S. West Coast from Canadian border to Mexican border\n* SL: St. Lawrence River above St. Regis\n',
  ),
)

export type MarineAreaCode = v.InferOutput<typeof MarineAreaCodeSchema>

export const AreaCodeSchema = v.pipe(
  v.union([StateTerritoryCodeSchema, MarineAreaCodeSchema]),
  v.description('State/territory codes and marine area codes'),
)

export type AreaCode = v.InferOutput<typeof AreaCodeSchema>

export const AstronomicalDataSchema = v.pipe(
  v.partial(
    v.object({
      sunrise: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          "The timestamp of sunrise, defined as when the sun angle is 90°35' from vertical.\n",
        ),
      ),
      sunset: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          "The timestamp of sunset, defined as when the sun angle is 90°35' from vertical.\n",
        ),
      ),
      transit: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The timestamp when the sun reaches its zenith.\n'),
      ),
      civilTwilightBegin: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The timestamp of the onset of civil twilight, defined as when the sun angle is 96° from vertical. This is the beginning of civil dawn and lasts until sunrise.\n',
        ),
      ),
      civilTwilightEnd: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The timestamp of the end of civil twilight, defined as when the sun angle is 96° from vertical. This is the end of civil dusk, which begins at sunset.\n',
        ),
      ),
      nauticalTwilightBegin: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The timestamp of the onset of nautical twilight, defined as when the sun angle is 102° from vertical. This is the beginning of nautical dawn and lasts until the civil dawn.\n',
        ),
      ),
      nauticalTwilightEnd: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The timestamp of the end of nautical twilight, defined as when the sun angle is 102° from vertical. This is the end of nautical dusk, which begins at the end of civil twilight.\n',
        ),
      ),
      astronomicalTwilightBegin: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The timestamp of the onset of astronomical twilight, defined as when the sun angle is 108° from vertical. This is the beginning of astronomical dawn and lasts until the nautical dawn.\n',
        ),
      ),
      astronomicalTwilightEnd: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The timestamp of the end of astronomical twilight, defined as when the sun angle is 108° from vertical. This is the end of astronomical dusk, which begins at the end of nautical twilight.\n',
        ),
      ),
    }),
  ),
  v.description(
    'An object representing sunrise, sunset, and twilight information for a location.\n',
  ),
)

export type AstronomicalData = v.InferOutput<typeof AstronomicalDataSchema>

export const ATSUIdentifierSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Z]{3,4}$/)),
  v.description('ATSU Identifier'),
)

export type ATSUIdentifier = v.InferOutput<typeof ATSUIdentifierSchema>

export const BinaryFileSchema = v.file()

export type BinaryFile = v.InferOutput<typeof BinaryFileSchema>

export const NWSCenterWeatherServiceUnitIdSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Three-letter identifier for a Center Weather Service Unit (CWSU).'),
)

export type NWSCenterWeatherServiceUnitId = v.InferOutput<
  typeof NWSCenterWeatherServiceUnitIdSchema
>

export const CenterWeatherAdvisorySchema = v.partial(
  v.strictObject({
    id: v.string(),
    issueTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    cwsu: NWSCenterWeatherServiceUnitIdSchema,
    sequence: v.pipe(v.number(), v.integer(), v.minValue(101)),
    start: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    end: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    observedProperty: v.string(),
    text: v.string(),
  }),
)

export type CenterWeatherAdvisory = v.InferOutput<typeof CenterWeatherAdvisorySchema>

export const CenterWeatherAdvisoryCollectionGeoJsonSchema = v.intersect([
  GeoJsonFeatureCollectionSchema,
  v.partial(
    v.object({
      features: v.array(v.partial(v.object({ properties: CenterWeatherAdvisorySchema }))),
    }),
  ),
])

export type CenterWeatherAdvisoryCollectionGeoJson = v.InferOutput<
  typeof CenterWeatherAdvisoryCollectionGeoJsonSchema
>

export const CenterWeatherAdvisoryGeoJsonSchema = v.intersect([
  GeoJsonFeatureSchema,
  v.partial(v.object({ properties: CenterWeatherAdvisorySchema })),
])

export type CenterWeatherAdvisoryGeoJson = v.InferOutput<typeof CenterWeatherAdvisoryGeoJsonSchema>

export const OfficeSchema = v.partial(
  v.strictObject({
    '@context': JsonLdContextSchema,
    '@type': v.literal('GovernmentOrganization'),
    '@id': v.pipe(v.string(), v.url()),
    id: v.string(),
    name: v.string(),
    address: v.partial(
      v.strictObject({
        '@type': v.literal('PostalAddress'),
        streetAddress: v.string(),
        addressLocality: v.string(),
        addressRegion: v.string(),
        postalCode: v.string(),
      }),
    ),
    telephone: v.string(),
    faxNumber: v.string(),
    email: v.string(),
    sameAs: v.pipe(v.string(), v.url()),
    nwsRegion: v.string(),
    parentOrganization: v.pipe(v.string(), v.url()),
    responsibleCounties: v.array(v.pipe(v.string(), v.url())),
    responsibleForecastZones: v.array(v.pipe(v.string(), v.url())),
    responsibleFireZones: v.array(v.pipe(v.string(), v.url())),
    approvedObservationStations: v.array(v.pipe(v.string(), v.url())),
  }),
)

export type Office = v.InferOutput<typeof OfficeSchema>

export const CenterWeatherServiceUnitJsonLdSchema = OfficeSchema

export type CenterWeatherServiceUnitJsonLd = v.InferOutput<
  typeof CenterWeatherServiceUnitJsonLdSchema
>

export const DateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.description('Date (in YYYY-MM-DD format).'),
)

export type Date = v.InferOutput<typeof DateSchema>

export const GeometryStringSchema = v.pipe(
  v.nullable(v.string()),
  v.description('A geometry represented in Well-Known Text (WKT) format.'),
)

export type GeometryString = v.InferOutput<typeof GeometryStringSchema>

export const ISO8601IntervalSchema = v.pipe(
  v.union([
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
        ),
      ),
      v.metadata({ examples: ['2007-03-01T13:00:00Z/2008-05-11T15:30:00Z'] }),
    ),
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?$/,
        ),
      ),
      v.metadata({ examples: ['2007-03-01T13:00:00Z/P1Y2M10DT2H30M'] }),
    ),
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
        ),
      ),
      v.metadata({ examples: ['P1Y2M10DT2H30M/2008-05-11T15:30:00Z'] }),
    ),
  ]),
  v.description(
    'A time interval in ISO 8601 format. This can be one of:\n\n    1. Start and end time\n    2. Start time and duration\n    3. Duration and end time\nThe string "NOW" can also be used in place of a start/end time.\n',
  ),
)

export type ISO8601Interval = v.InferOutput<typeof ISO8601IntervalSchema>

export const UnitOfMeasureSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^((wmo|uc|wmoUnit|nwsUnit):)?.*$/)),
  v.description(
    'A string denoting a unit of measure, expressed in the format "{unit}" or "{namespace}:{unit}".\nUnits with the namespace "wmo" or "wmoUnit" are defined in the World Meteorological Organization Codes Registry at http://codes.wmo.int/common/unit and should be canonically resolvable to http://codes.wmo.int/common/unit/{unit}.\nUnits with the namespace "nwsUnit" are currently custom and do not align to any standard.\nUnits with no namespace or the namespace "uc" are compliant with the Unified Code for Units of Measure syntax defined at https://unitsofmeasure.org/. This also aligns with recent versions of the Geographic Markup Language (GML) standard, the IWXXM standard, and OGC Observations and Measurements v2.0 (ISO/DIS 19156).\nNamespaced units are considered deprecated. We will be aligning API to use the same standards as GML/IWXXM in the future.\n',
  ),
)

export type UnitOfMeasure = v.InferOutput<typeof UnitOfMeasureSchema>

export const QuantitativeValueSchema = v.pipe(
  v.partial(
    v.strictObject({
      value: v.pipe(v.nullable(v.number()), v.description('A measured value')),
      maxValue: v.pipe(
        v.number(),
        v.description('The maximum value of a range of measured values'),
      ),
      minValue: v.pipe(
        v.number(),
        v.description('The minimum value of a range of measured values'),
      ),
      unitCode: UnitOfMeasureSchema,
      qualityControl: v.pipe(
        v.picklist(['Z', 'C', 'S', 'V', 'X', 'Q', 'G', 'B', 'T']),
        v.description(
          'For values in observation records, the quality control flag from the MADIS system. The definitions of these flags can be found at https://madis.ncep.noaa.gov/madis_sfc_qc_notes.shtml\n',
        ),
      ),
    }),
  ),
  v.description(
    'A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue\n',
  ),
)

export type QuantitativeValue = v.InferOutput<typeof QuantitativeValueSchema>

export const GridpointQuantitativeValueLayerSchema = v.pipe(
  v.object({
    uom: v.optional(UnitOfMeasureSchema),
    values: v.array(
      v.strictObject({ validTime: ISO8601IntervalSchema, value: v.nullable(v.number()) }),
    ),
  }),
  v.description(
    'A gridpoint layer consisting of quantitative values (numeric values with associated units of measure).\n',
  ),
)

export type GridpointQuantitativeValueLayer = v.InferOutput<
  typeof GridpointQuantitativeValueLayerSchema
>

export const GridpointSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        '@context': JsonLdContextSchema,
        geometry: GeometryStringSchema,
        '@id': v.pipe(v.string(), v.url()),
        '@type': v.literal('wx:Gridpoint'),
        updateTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        validTimes: ISO8601IntervalSchema,
        elevation: QuantitativeValueSchema,
        forecastOffice: v.pipe(v.string(), v.url()),
        gridId: v.string(),
        gridX: v.pipe(v.number(), v.integer(), v.minValue(0)),
        gridY: v.pipe(v.number(), v.integer(), v.minValue(0)),
        weather: v.object({
          values: v.array(
            v.strictObject({
              validTime: ISO8601IntervalSchema,
              value: v.array(
                v.pipe(
                  v.strictObject({
                    coverage: v.nullable(
                      v.picklist([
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
                    weather: v.nullable(
                      v.picklist([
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
                    intensity: v.nullable(v.picklist(['very_light', 'light', 'moderate', 'heavy'])),
                    visibility: QuantitativeValueSchema,
                    attributes: v.array(
                      v.picklist([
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
                  v.description('A value object representing expected weather phenomena.'),
                ),
              ),
            }),
          ),
        }),
        hazards: v.object({
          values: v.array(
            v.strictObject({
              validTime: ISO8601IntervalSchema,
              value: v.array(
                v.pipe(
                  v.object({
                    phenomenon: v.pipe(
                      v.pipe(v.string(), v.regex(/^\w{2}$/)),
                      v.description(
                        'Hazard code. This value will correspond to a P-VTEC phenomenon code as defined in NWS Directive 10-1703.\n',
                      ),
                    ),
                    significance: v.pipe(
                      v.pipe(v.string(), v.regex(/^\w$/)),
                      v.description(
                        'Significance code. This value will correspond to a P-VTEC significance code as defined in NWS Directive 10-1703.\nThis will most frequently be "A" for a watch or "Y" for an advisory.\n',
                      ),
                    ),
                    event_number: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description(
                        'Event number. If this hazard refers to a national or regional center product (such as a Storm Prediction Center convective watch), this value will be the sequence number of that product.\n',
                      ),
                    ),
                  }),
                  v.description('A value object representing an expected hazard.'),
                ),
              ),
            }),
          ),
        }),
      }),
    ),
    v.check((input) =>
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
          ].includes(key) || v.safeParse(GridpointQuantitativeValueLayerSchema, value).success,
      ),
    ),
  ),
  v.description(
    'Raw forecast data for a 2.5km grid square.\nThis is a list of all potential data layers that may appear. Some layers may not be present in all areas.\n* temperature\n* dewpoint\n* maxTemperature\n* minTemperature\n* relativeHumidity\n* apparentTemperature\n* heatIndex\n* windChill\n* wetBulbGlobeTemperature\n* skyCover\n* windDirection\n* windSpeed\n* windGust\n* weather\n* hazards: Watch and advisory products in effect\n* heatRisk\n* probabilityOfPrecipitation\n* quantitativePrecipitation\n* iceAccumulation\n* snowfallAmount\n* snowLevel\n* ceilingHeight\n* visibility\n* transportWindSpeed\n* transportWindDirection\n* mixingHeight\n* hainesIndex\n* lightningActivityLevel\n* twentyFootWindSpeed\n* twentyFootWindDirection\n* waveHeight\n* wavePeriod\n* waveDirection\n* primarySwellHeight\n* primarySwellDirection\n* secondarySwellHeight\n* secondarySwellDirection\n* wavePeriod2\n* windWaveHeight\n* dispersionIndex\n* pressure: Barometric pressure\n* probabilityOfTropicalStormWinds\n* probabilityOfHurricaneWinds\n* potentialOf15mphWinds\n* potentialOf25mphWinds\n* potentialOf35mphWinds\n* potentialOf45mphWinds\n* potentialOf20mphWindGusts\n* potentialOf30mphWindGusts\n* potentialOf40mphWindGusts\n* potentialOf50mphWindGusts\n* potentialOf60mphWindGusts\n* grasslandFireDangerIndex\n* probabilityOfThunder\n* davisStabilityIndex\n* atmosphericDispersionIndex\n* lowVisibilityOccurrenceRiskIndex\n* stability\n* redFlagThreatIndex\n',
  ),
)

export type Gridpoint = v.InferOutput<typeof GridpointSchema>

export const GridpointGeoJsonSchema = v.intersect([
  GeoJsonFeatureSchema,
  v.partial(v.object({ properties: GridpointSchema })),
])

export type GridpointGeoJson = v.InferOutput<typeof GridpointGeoJsonSchema>

export const GridpointJsonLdSchema = GridpointSchema

export type GridpointJsonLd = v.InferOutput<typeof GridpointJsonLdSchema>

export const GridpointForecastUnitsSchema = v.pipe(
  v.optional(v.picklist(['us', 'si']), 'us'),
  v.description('Denotes the units used in the textual portions of the forecast.'),
)

export type GridpointForecastUnits = v.InferOutput<typeof GridpointForecastUnitsSchema>

export const Gridpoint12hForecastPeriodSchema = v.pipe(
  v.partial(
    v.strictObject({
      number: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('Sequential period number.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'A textual identifier for the period. This value will not be present for hourly forecasts.\n',
        ),
        v.metadata({ examples: ['Tuesday Night'] }),
      ),
      startTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The starting time that this forecast period is valid for.'),
      ),
      endTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The ending time that this forecast period is valid for.'),
      ),
      isDaytime: v.pipe(
        v.boolean(),
        v.description('Indicates whether this period is daytime or nighttime.'),
      ),
      temperature: v.pipe(
        v.union([QuantitativeValueSchema, v.pipe(v.number(), v.integer())]),
        v.description(
          'High/low temperature for the period, depending on whether the period is day or night.\nThis property as an integer value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.\n',
        ),
      ),
      temperatureUnit: v.pipe(
        v.picklist(['F', 'C']),
        v.description(
          'The unit of the temperature value (Fahrenheit or Celsius).\nThis property is deprecated. Future versions will indicate the unit within the quantitative value object for the temperature property. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.\n',
        ),
        v.metadata({ deprecated: true }),
      ),
      temperatureTrend: v.pipe(
        v.nullable(v.picklist(['rising', 'falling'])),
        v.description(
          'If not null, indicates a non-diurnal temperature trend for the period (either rising temperature overnight, or falling temperature during the day)\n',
        ),
      ),
      probabilityOfPrecipitation: v.pipe(
        QuantitativeValueSchema,
        v.description('Probability of precipitation for the period.'),
      ),
      windSpeed: v.pipe(
        v.union([QuantitativeValueSchema, v.string()]),
        v.description(
          'Wind speed for the period.\nThis property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.\n',
        ),
      ),
      windGust: v.pipe(
        v.union([QuantitativeValueSchema, v.string(), v.null()]),
        v.description(
          'Peak wind gust for the period.\nThis property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.\n',
        ),
      ),
      windDirection: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The prevailing direction of the wind for the period, using a 16-point compass.',
        ),
      ),
      icon: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('A link to an icon representing the forecast summary.'),
        v.metadata({ deprecated: true }),
      ),
      shortForecast: v.pipe(
        v.string(),
        v.description('A brief textual forecast summary for the period.'),
      ),
      detailedForecast: v.pipe(
        v.string(),
        v.description('A detailed textual forecast for the period.'),
      ),
    }),
  ),
  v.description(
    'An object containing forecast information for a specific time period (generally 12-hour or 1-hour).\n',
  ),
)

export type Gridpoint12hForecastPeriod = v.InferOutput<typeof Gridpoint12hForecastPeriodSchema>

export const Gridpoint12hForecastSchema = v.pipe(
  v.partial(
    v.strictObject({
      '@context': JsonLdContextSchema,
      geometry: GeometryStringSchema,
      units: GridpointForecastUnitsSchema,
      forecastGenerator: v.pipe(
        v.string(),
        v.description(
          'The internal generator class used to create the forecast text (used for NWS debugging).',
        ),
      ),
      generatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time this forecast data was generated.'),
      ),
      updateTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The last update time of the data this forecast was generated from.'),
      ),
      validTimes: ISO8601IntervalSchema,
      elevation: QuantitativeValueSchema,
      periods: v.pipe(
        v.array(Gridpoint12hForecastPeriodSchema),
        v.description('An array of forecast periods.'),
      ),
    }),
  ),
  v.description('A multi-day forecast for a 2.5km grid square.'),
)

export type Gridpoint12hForecast = v.InferOutput<typeof Gridpoint12hForecastSchema>

export const GridpointHourlyForecastPeriodSchema = v.pipe(
  v.partial(
    v.strictObject({
      number: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('Sequential period number.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'A textual identifier for the period. This value will not be present for hourly forecasts.\n',
        ),
        v.metadata({ examples: ['Tuesday Night'] }),
      ),
      startTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The starting time that this forecast period is valid for.'),
      ),
      endTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The ending time that this forecast period is valid for.'),
      ),
      isDaytime: v.pipe(
        v.boolean(),
        v.description('Indicates whether this period is daytime or nighttime.'),
      ),
      temperature: v.pipe(
        v.union([QuantitativeValueSchema, v.pipe(v.number(), v.integer())]),
        v.description(
          'High/low temperature for the period, depending on whether the period is day or night.\nThis property as an integer value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.\n',
        ),
      ),
      temperatureUnit: v.pipe(
        v.picklist(['F', 'C']),
        v.description(
          'The unit of the temperature value (Fahrenheit or Celsius).\nThis property is deprecated. Future versions will indicate the unit within the quantitative value object for the temperature property. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.\n',
        ),
        v.metadata({ deprecated: true }),
      ),
      temperatureTrend: v.pipe(
        v.nullable(v.picklist(['rising', 'falling'])),
        v.description(
          'If not null, indicates a non-diurnal temperature trend for the period (either rising temperature overnight, or falling temperature during the day)\n',
        ),
      ),
      probabilityOfPrecipitation: v.pipe(
        QuantitativeValueSchema,
        v.description('Probability of precipitation for the period.'),
      ),
      dewpoint: v.pipe(
        QuantitativeValueSchema,
        v.description('Dewpoint. Only provided in hourly forecasts.\n'),
      ),
      relativeHumidity: v.pipe(
        QuantitativeValueSchema,
        v.description('Relative humidity. Only provided in hourly forecasts.\n'),
      ),
      windSpeed: v.pipe(
        v.union([QuantitativeValueSchema, v.string()]),
        v.description(
          'Wind speed for the period.\nThis property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.\n',
        ),
      ),
      windGust: v.pipe(
        v.union([QuantitativeValueSchema, v.string(), v.null()]),
        v.description(
          'Peak wind gust for the period.\nThis property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.\n',
        ),
      ),
      windDirection: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The prevailing direction of the wind for the period, using a 16-point compass.',
        ),
      ),
      icon: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('A link to an icon representing the forecast summary.'),
        v.metadata({ deprecated: true }),
      ),
      shortForecast: v.pipe(
        v.string(),
        v.description('A brief textual forecast summary for the period.'),
      ),
      detailedForecast: v.pipe(
        v.string(),
        v.description('A detailed textual forecast for the period.'),
      ),
    }),
  ),
  v.description(
    'An object containing forecast information for a specific time period (generally 12-hour or 1-hour).\n',
  ),
)

export type GridpointHourlyForecastPeriod = v.InferOutput<
  typeof GridpointHourlyForecastPeriodSchema
>

export const GridpointHourlyForecastSchema = v.pipe(
  v.partial(
    v.strictObject({
      '@context': JsonLdContextSchema,
      geometry: GeometryStringSchema,
      units: GridpointForecastUnitsSchema,
      forecastGenerator: v.pipe(
        v.string(),
        v.description(
          'The internal generator class used to create the forecast text (used for NWS debugging).',
        ),
      ),
      generatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time this forecast data was generated.'),
      ),
      updateTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The last update time of the data this forecast was generated from.'),
      ),
      validTimes: ISO8601IntervalSchema,
      elevation: QuantitativeValueSchema,
      periods: v.pipe(
        v.array(GridpointHourlyForecastPeriodSchema),
        v.description('An array of forecast periods.'),
      ),
    }),
  ),
  v.description('An hourly forecast for a 2.5km grid square.'),
)

export type GridpointHourlyForecast = v.InferOutput<typeof GridpointHourlyForecastSchema>

export const Gridpoint12hForecastGeoJsonSchema = v.intersect([
  GeoJsonFeatureSchema,
  v.partial(v.object({ properties: Gridpoint12hForecastSchema })),
])

export type Gridpoint12hForecastGeoJson = v.InferOutput<typeof Gridpoint12hForecastGeoJsonSchema>

export const GridpointHourlyForecastGeoJsonSchema = v.intersect([
  GeoJsonFeatureSchema,
  v.partial(v.object({ properties: GridpointHourlyForecastSchema })),
])

export type GridpointHourlyForecastGeoJson = v.InferOutput<
  typeof GridpointHourlyForecastGeoJsonSchema
>

export const Gridpoint12hForecastJsonLdSchema = v.intersect([
  Gridpoint12hForecastSchema,
  v.object({ '@context': JsonLdContextSchema, geometry: GeometryStringSchema }),
])

export type Gridpoint12hForecastJsonLd = v.InferOutput<typeof Gridpoint12hForecastJsonLdSchema>

export const GridpointHourlyForecastJsonLdSchema = v.intersect([
  GridpointHourlyForecastSchema,
  v.object({ '@context': JsonLdContextSchema, geometry: GeometryStringSchema }),
])

export type GridpointHourlyForecastJsonLd = v.InferOutput<
  typeof GridpointHourlyForecastJsonLdSchema
>

export const ISO8601DurationSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?$/)),
  v.description('A time duration in ISO 8601 format.'),
  v.metadata({ examples: ['P2DT12H'] }),
)

export type ISO8601Duration = v.InferOutput<typeof ISO8601DurationSchema>

export const LandRegionCodeSchema = v.pipe(
  v.picklist(['AR', 'CR', 'ER', 'PR', 'SR', 'WR']),
  v.description(
    'Land region code. These correspond to the six NWS regional headquarters:\n* AR: Alaska Region\n* CR: Central Region\n* ER: Eastern Region\n* PR: Pacific Region\n* SR: Southern Region\n* WR: Western Region\n',
  ),
)

export type LandRegionCode = v.InferOutput<typeof LandRegionCodeSchema>

export const MarineRegionCodeSchema = v.pipe(
  v.picklist(['AL', 'AT', 'GL', 'GM', 'PA', 'PI']),
  v.description(
    'Marine region code. These are groups of marine areas combined.\n* AL: Alaska waters (PK)\n* AT: Atlantic Ocean (AM, AN)\n* GL: Great Lakes (LC, LE, LH, LM, LO, LS, SL)\n* GM: Gulf of Mexico (GM)\n* PA: Eastern Pacific Ocean and U.S. West Coast (PZ)\n* PI: Central and Western Pacific (PH, PM, PS)\n',
  ),
)

export type MarineRegionCode = v.InferOutput<typeof MarineRegionCodeSchema>

export const MetarPhenomenonSchema = v.pipe(
  v.strictObject({
    intensity: v.nullable(v.picklist(['light', 'heavy'])),
    modifier: v.nullable(
      v.picklist([
        'patches',
        'blowing',
        'low_drifting',
        'freezing',
        'shallow',
        'partial',
        'showers',
      ]),
    ),
    weather: v.picklist([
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
    rawString: v.string(),
    inVicinity: v.optional(v.boolean()),
  }),
  v.description('An object representing a decoded METAR phenomenon string.'),
)

export type MetarPhenomenon = v.InferOutput<typeof MetarPhenomenonSchema>

export const MetarSkyCoverageSchema = v.picklist(['OVC', 'BKN', 'SCT', 'FEW', 'SKC', 'CLR', 'VV'])

export type MetarSkyCoverage = v.InferOutput<typeof MetarSkyCoverageSchema>

export const NWSConnectDocumentMetadataSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      startTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time when the document becomes active. ISO8601 datetime.'),
      ),
      endTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time when the document becomes inactive. ISO8601 datetime.'),
      ),
      updateTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the document was last updated. ISO8601 datetime.'),
      ),
      title: v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('A short title.')),
      description: v.pipe(v.string(), v.description('A longer description and/or caption.')),
      priority: v.pipe(
        v.boolean(),
        v.description('An indicator that a weather story should be emphasized.'),
      ),
      download: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the media content for the weather story.'),
      ),
    }),
  ),
  v.description('Metadata for an NWS Connect document.'),
)

export type NWSConnectDocumentMetadata = v.InferOutput<typeof NWSConnectDocumentMetadataSchema>

export const NWSForecastOfficeIdSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Three-letter identifier for a NWS office.'),
)

export type NWSForecastOfficeId = v.InferOutput<typeof NWSForecastOfficeIdSchema>

export const NWSNationalHQIdSchema = v.pipe(
  v.literal('NWS'),
  v.description('Three-letter identifier for NWS National HQ.'),
)

export type NWSNationalHQId = v.InferOutput<typeof NWSNationalHQIdSchema>

export const NWSRegionalHQIdSchema = v.pipe(
  v.picklist(['ARH', 'CRH', 'ERH', 'PRH', 'SRH', 'WRH']),
  v.description('Three-letter identifier for a NWS Regional HQ.'),
)

export type NWSRegionalHQId = v.InferOutput<typeof NWSRegionalHQIdSchema>

export const NWSOfficeIdSchema = v.union([
  NWSForecastOfficeIdSchema,
  NWSRegionalHQIdSchema,
  NWSNationalHQIdSchema,
])

export type NWSOfficeId = v.InferOutput<typeof NWSOfficeIdSchema>

export const NWSZoneTypeSchema = v.picklist([
  'land',
  'marine',
  'forecast',
  'public',
  'coastal',
  'offshore',
  'fire',
  'county',
])

export type NWSZoneType = v.InferOutput<typeof NWSZoneTypeSchema>

export const ObservationSchema = v.partial(
  v.strictObject({
    '@context': JsonLdContextSchema,
    geometry: GeometryStringSchema,
    '@id': v.pipe(v.string(), v.url()),
    '@type': v.literal('wx:ObservationStation'),
    elevation: QuantitativeValueSchema,
    station: v.pipe(v.string(), v.url()),
    stationId: v.string(),
    stationName: v.string(),
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    rawMessage: v.string(),
    textDescription: v.string(),
    icon: v.pipe(v.nullable(v.pipe(v.string(), v.url())), v.metadata({ deprecated: true })),
    presentWeather: v.array(MetarPhenomenonSchema),
    temperature: QuantitativeValueSchema,
    dewpoint: QuantitativeValueSchema,
    windDirection: QuantitativeValueSchema,
    windSpeed: QuantitativeValueSchema,
    windGust: QuantitativeValueSchema,
    barometricPressure: QuantitativeValueSchema,
    seaLevelPressure: QuantitativeValueSchema,
    visibility: QuantitativeValueSchema,
    maxTemperatureLast24Hours: QuantitativeValueSchema,
    minTemperatureLast24Hours: QuantitativeValueSchema,
    precipitationLastHour: QuantitativeValueSchema,
    precipitationLast3Hours: QuantitativeValueSchema,
    precipitationLast6Hours: QuantitativeValueSchema,
    relativeHumidity: QuantitativeValueSchema,
    windChill: QuantitativeValueSchema,
    heatIndex: QuantitativeValueSchema,
    cloudLayers: v.nullable(
      v.array(v.strictObject({ base: QuantitativeValueSchema, amount: MetarSkyCoverageSchema })),
    ),
  }),
)

export type Observation = v.InferOutput<typeof ObservationSchema>

export const ObservationGeoJsonSchema = v.intersect([
  GeoJsonFeatureSchema,
  v.partial(v.object({ properties: ObservationSchema })),
])

export type ObservationGeoJson = v.InferOutput<typeof ObservationGeoJsonSchema>

export const ObservationJsonLdSchema = ObservationSchema

export type ObservationJsonLd = v.InferOutput<typeof ObservationJsonLdSchema>

export const ObservationCollectionGeoJsonSchema = v.intersect([
  GeoJsonFeatureCollectionSchema,
  v.partial(
    v.object({
      features: v.array(v.partial(v.object({ properties: ObservationSchema }))),
      pagination: PaginationInfoSchema,
    }),
  ),
])

export type ObservationCollectionGeoJson = v.InferOutput<typeof ObservationCollectionGeoJsonSchema>

export const ObservationCollectionJsonLdSchema = v.partial(
  v.strictObject({
    '@context': JsonLdContextSchema,
    '@graph': v.array(ObservationSchema),
    pagination: PaginationInfoSchema,
  }),
)

export type ObservationCollectionJsonLd = v.InferOutput<typeof ObservationCollectionJsonLdSchema>

export const ObservationStationSchema = v.partial(
  v.strictObject({
    '@context': JsonLdContextSchema,
    geometry: GeometryStringSchema,
    '@id': v.pipe(v.string(), v.url()),
    '@type': v.literal('wx:ObservationStation'),
    elevation: QuantitativeValueSchema,
    stationIdentifier: v.string(),
    name: v.string(),
    timeZone: v.string(),
    provider: v.pipe(
      v.string(),
      v.description('The data provider for this station. E.g., "ASOS," "MesoWest," etc.'),
    ),
    subProvider: v.pipe(
      v.string(),
      v.description('The sub-provider of for this station. E.g., "FAA," "DOT," etc.'),
    ),
    forecast: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('A link to the NWS public forecast zone containing this station.'),
    ),
    county: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('A link to the NWS county zone containing this station.'),
    ),
    fireWeatherZone: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('A link to the NWS fire weather forecast zone containing this station.'),
    ),
    distance: QuantitativeValueSchema,
    bearing: QuantitativeValueSchema,
  }),
)

export type ObservationStation = v.InferOutput<typeof ObservationStationSchema>

export const ObservationStationGeoJsonSchema = v.intersect([
  GeoJsonFeatureSchema,
  v.partial(v.object({ properties: ObservationStationSchema })),
])

export type ObservationStationGeoJson = v.InferOutput<typeof ObservationStationGeoJsonSchema>

export const ObservationStationJsonLdSchema = v.intersect([
  ObservationStationSchema,
  v.object({ '@context': JsonLdContextSchema, geometry: GeometryStringSchema }),
])

export type ObservationStationJsonLd = v.InferOutput<typeof ObservationStationJsonLdSchema>

export const ObservationStationCollectionGeoJsonSchema = v.intersect([
  GeoJsonFeatureCollectionSchema,
  v.partial(
    v.object({
      features: v.array(v.partial(v.object({ properties: ObservationStationSchema }))),
      observationStations: v.array(v.pipe(v.string(), v.url())),
      pagination: PaginationInfoSchema,
    }),
  ),
])

export type ObservationStationCollectionGeoJson = v.InferOutput<
  typeof ObservationStationCollectionGeoJsonSchema
>

export const ObservationStationCollectionJsonLdSchema = v.partial(
  v.strictObject({
    '@context': JsonLdContextSchema,
    '@graph': v.array(ObservationStationSchema),
    observationStations: v.array(v.pipe(v.string(), v.url())),
    pagination: PaginationInfoSchema,
  }),
)

export type ObservationStationCollectionJsonLd = v.InferOutput<
  typeof ObservationStationCollectionJsonLdSchema
>

export const OfficeBriefingSchema = NWSConnectDocumentMetadataSchema

export type OfficeBriefing = v.InferOutput<typeof OfficeBriefingSchema>

export const OfficeHeadlineSchema = v.partial(
  v.object({
    '@context': JsonLdContextSchema,
    '@id': v.pipe(v.string(), v.url()),
    id: v.string(),
    office: v.pipe(v.string(), v.url()),
    important: v.boolean(),
    issuanceTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    link: v.pipe(v.string(), v.url()),
    name: v.string(),
    title: v.string(),
    summary: v.nullable(v.string()),
    content: v.string(),
  }),
)

export type OfficeHeadline = v.InferOutput<typeof OfficeHeadlineSchema>

export const OfficeHeadlineCollectionSchema = v.strictObject({
  '@context': JsonLdContextSchema,
  '@graph': v.array(OfficeHeadlineSchema),
})

export type OfficeHeadlineCollection = v.InferOutput<typeof OfficeHeadlineCollectionSchema>

export const OfficeWeatherStorySchema = v.intersect([
  NWSConnectDocumentMetadataSchema,
  v.partial(
    v.object({
      altText: v.pipe(
        v.string(),
        v.description(
          'Alternative text description of the content of the image for assistive technology.',
        ),
      ),
      order: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(7)),
        v.description(
          'The order in which a weather story should be displayed. Unique for each object.',
        ),
      ),
    }),
  ),
])

export type OfficeWeatherStory = v.InferOutput<typeof OfficeWeatherStorySchema>

export const OfficeWeatherStoryCollectionSchema = v.array(OfficeWeatherStorySchema)

export type OfficeWeatherStoryCollection = v.InferOutput<typeof OfficeWeatherStoryCollectionSchema>

export const RelativeLocationSchema = v.partial(
  v.object({
    city: v.string(),
    state: v.string(),
    distance: QuantitativeValueSchema,
    bearing: QuantitativeValueSchema,
  }),
)

export type RelativeLocation = v.InferOutput<typeof RelativeLocationSchema>

export const RelativeLocationGeoJsonSchema = v.intersect([
  GeoJsonFeatureSchema,
  v.partial(v.object({ properties: RelativeLocationSchema })),
])

export type RelativeLocationGeoJson = v.InferOutput<typeof RelativeLocationGeoJsonSchema>

export const RelativeLocationJsonLdSchema = v.intersect([
  RelativeLocationSchema,
  v.object({ geometry: GeometryStringSchema }),
])

export type RelativeLocationJsonLd = v.InferOutput<typeof RelativeLocationJsonLdSchema>

export const PointSchema = v.partial(
  v.object({
    '@context': JsonLdContextSchema,
    geometry: GeometryStringSchema,
    '@id': v.pipe(v.string(), v.url()),
    '@type': v.literal('wx:Point'),
    cwa: NWSForecastOfficeIdSchema,
    type: v.pipe(
      v.picklist(['land', 'marine']),
      v.description('Whether the specific point is on land or marine'),
    ),
    forecastOffice: v.pipe(v.string(), v.url()),
    gridId: NWSForecastOfficeIdSchema,
    gridX: v.pipe(v.number(), v.integer(), v.minValue(0)),
    gridY: v.pipe(v.number(), v.integer(), v.minValue(0)),
    forecast: v.pipe(v.string(), v.url()),
    forecastHourly: v.pipe(v.string(), v.url()),
    forecastGridData: v.pipe(v.string(), v.url()),
    observationStations: v.pipe(v.string(), v.url()),
    relativeLocation: v.union([RelativeLocationGeoJsonSchema, RelativeLocationJsonLdSchema]),
    forecastZone: v.pipe(v.string(), v.url()),
    county: v.pipe(v.string(), v.url()),
    fireWeatherZone: v.pipe(v.string(), v.url()),
    timeZone: v.string(),
    radarStation: v.string(),
    astronomicalData: AstronomicalDataSchema,
    nwr: v.pipe(
      v.partial(
        v.object({
          transmitter: v.pipe(v.nullable(v.string()), v.description('Transmitter callsign')),
          sameCode: v.pipe(v.string(), v.description("The SAME code of this point's county")),
          areaBroadcast: v.pipe(
            v.nullable(v.pipe(v.string(), v.url())),
            v.description('A link to the area NWR broadcast from this transmitter'),
          ),
          pointBroadcast: v.pipe(
            v.nullable(v.pipe(v.string(), v.url())),
            v.description('A link to the local NWR broadcast for this point'),
          ),
        }),
      ),
      v.description('NOAA Weather Radio metadata for this point'),
    ),
  }),
)

export type Point = v.InferOutput<typeof PointSchema>

export const PointGeoJsonSchema = v.intersect([
  GeoJsonFeatureSchema,
  v.partial(v.object({ properties: PointSchema })),
])

export type PointGeoJson = v.InferOutput<typeof PointGeoJsonSchema>

export const PointJsonLdSchema = v.intersect([
  PointSchema,
  v.object({ '@context': JsonLdContextSchema, geometry: GeometryStringSchema }),
])

export type PointJsonLd = v.InferOutput<typeof PointJsonLdSchema>

export const PointStringSchema = v.pipe(
  v.string(),
  v.regex(/^(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)$/),
)

export type PointString = v.InferOutput<typeof PointStringSchema>

export const ProblemDetailSchema = v.pipe(
  v.looseObject({
    type: v.pipe(
      v.optional(v.pipe(v.string(), v.url()), 'about:blank'),
      v.description(
        'A URI reference (RFC 3986) that identifies the problem type. This is only an identifier and is not necessarily a resolvable URL.\n',
      ),
      v.metadata({ examples: ['urn:noaa:nws:api:UnexpectedProblem'] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('A short, human-readable summary of the problem type.'),
      v.metadata({ examples: ['Unexpected Problem'] }),
    ),
    status: v.pipe(
      v.pipe(v.number(), v.minValue(100), v.maxValue(999)),
      v.description(
        'The HTTP status code (RFC 7231, Section 6) generated by the origin server for this occurrence of the problem.\n',
      ),
      v.metadata({ examples: [500] }),
    ),
    detail: v.pipe(
      v.string(),
      v.description('A human-readable explanation specific to this occurrence of the problem.'),
      v.metadata({ examples: ['An unexpected problem has occurred.'] }),
    ),
    instance: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        'A URI reference (RFC 3986) that identifies the specific occurrence of the problem. This is only an identifier and is not necessarily a resolvable URL.\n',
      ),
      v.metadata({ examples: ['urn:noaa:nws:api:request:493c3a1d-f87e-407f-ae2c-24483f5aab63'] }),
    ),
    correlationId: v.pipe(
      v.string(),
      v.description(
        'A unique identifier for the request, used for NWS debugging purposes. Please include this identifier with any correspondence to help us investigate your issue.\n',
      ),
      v.metadata({ examples: ['493c3a1d-f87e-407f-ae2c-24483f5aab63'] }),
    ),
  }),
  v.description(
    'Detail about an error. This document conforms to RFC 7807 (Problem Details for HTTP APIs).',
  ),
)

export type ProblemDetail = v.InferOutput<typeof ProblemDetailSchema>

export const RegionCodeSchema = v.union([LandRegionCodeSchema, MarineRegionCodeSchema])

export type RegionCode = v.InferOutput<typeof RegionCodeSchema>

export const SigmetSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.string(), v.url()),
    issueTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    fir: v.nullable(v.string()),
    atsu: ATSUIdentifierSchema,
    sequence: v.nullable(v.string()),
    phenomenon: v.nullable(v.pipe(v.string(), v.url())),
    start: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    end: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type Sigmet = v.InferOutput<typeof SigmetSchema>

export const SigmetGeoJsonSchema = v.intersect([
  GeoJsonFeatureSchema,
  v.partial(v.object({ properties: SigmetSchema })),
])

export type SigmetGeoJson = v.InferOutput<typeof SigmetGeoJsonSchema>

export const SigmetCollectionGeoJsonSchema = v.intersect([
  GeoJsonFeatureCollectionSchema,
  v.partial(v.object({ features: v.array(SigmetGeoJsonSchema) })),
])

export type SigmetCollectionGeoJson = v.InferOutput<typeof SigmetCollectionGeoJsonSchema>

export const SigmetSequenceNumberSchema = v.string()

export type SigmetSequenceNumber = v.InferOutput<typeof SigmetSequenceNumberSchema>

export const TextProductSchema = v.partial(
  v.strictObject({
    '@context': JsonLdContextSchema,
    '@id': v.pipe(v.string(), v.url()),
    id: v.string(),
    wmoCollectiveId: v.string(),
    issuingOffice: v.string(),
    issuanceTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    productCode: v.string(),
    productName: v.string(),
    productText: v.string(),
  }),
)

export type TextProduct = v.InferOutput<typeof TextProductSchema>

export const TextProductCollectionSchema = v.partial(
  v.strictObject({ '@context': JsonLdContextSchema, '@graph': v.array(TextProductSchema) }),
)

export type TextProductCollection = v.InferOutput<typeof TextProductCollectionSchema>

export const TextProductTypeCollectionSchema = v.partial(
  v.strictObject({
    '@context': JsonLdContextSchema,
    '@graph': v.array(v.strictObject({ productCode: v.string(), productName: v.string() })),
  }),
)

export type TextProductTypeCollection = v.InferOutput<typeof TextProductTypeCollectionSchema>

export const TextProductLocationCollectionSchema = v.partial(
  v.strictObject({
    '@context': JsonLdContextSchema,
    locations: v.record(v.string(), v.nullable(v.string())),
  }),
)

export type TextProductLocationCollection = v.InferOutput<
  typeof TextProductLocationCollectionSchema
>

export const TimeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^([01][0-9]|2[0-3])[0-5][0-9]$/)),
  v.description('A time (in HHMM format). This is always specified in UTC (Zulu) time.'),
)

export type Time = v.InferOutput<typeof TimeSchema>

export const ZoneSchema = v.partial(
  v.strictObject({
    '@context': JsonLdContextSchema,
    geometry: GeometryStringSchema,
    '@id': v.pipe(v.string(), v.url()),
    '@type': v.literal('wx:Zone'),
    id: NWSZoneIDSchema,
    type: NWSZoneTypeSchema,
    name: v.string(),
    effectiveDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    expirationDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    state: v.union([StateTerritoryCodeSchema, v.literal(''), v.null()]),
    forecastOffice: v.pipe(v.string(), v.url()),
    gridIdentifier: v.string(),
    awipsLocationIdentifier: v.string(),
    cwa: v.pipe(v.array(NWSForecastOfficeIdSchema), v.metadata({ deprecated: true })),
    forecastOffices: v.pipe(v.array(v.pipe(v.string(), v.url())), v.metadata({ deprecated: true })),
    timeZone: v.array(v.string()),
    observationStations: v.array(v.pipe(v.string(), v.url())),
    radarStation: v.nullable(v.string()),
  }),
)

export type Zone = v.InferOutput<typeof ZoneSchema>

export const ZoneGeoJsonSchema = v.intersect([
  GeoJsonFeatureSchema,
  v.partial(v.object({ properties: ZoneSchema })),
])

export type ZoneGeoJson = v.InferOutput<typeof ZoneGeoJsonSchema>

export const ZoneJsonLdSchema = ZoneSchema

export type ZoneJsonLd = v.InferOutput<typeof ZoneJsonLdSchema>

export const ZoneCollectionGeoJsonSchema = v.intersect([
  GeoJsonFeatureCollectionSchema,
  v.partial(v.object({ features: v.array(v.partial(v.object({ properties: ZoneSchema }))) })),
])

export type ZoneCollectionGeoJson = v.InferOutput<typeof ZoneCollectionGeoJsonSchema>

export const ZoneCollectionJsonLdSchema = v.partial(
  v.strictObject({ '@context': JsonLdContextSchema, '@graph': v.array(ZoneSchema) }),
)

export type ZoneCollectionJsonLd = v.InferOutput<typeof ZoneCollectionJsonLdSchema>

export const ZoneForecastSchema = v.pipe(
  v.partial(
    v.strictObject({
      '@context': JsonLdContextSchema,
      geometry: GeometryStringSchema,
      zone: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('An API link to the zone this forecast is for.'),
      ),
      updated: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time this zone forecast product was published.'),
      ),
      periods: v.pipe(
        v.array(
          v.strictObject({
            number: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('A sequential identifier number.'),
            ),
            name: v.pipe(
              v.string(),
              v.description('A textual description of the period.'),
              v.metadata({ examples: ['This Afternoon'] }),
            ),
            detailedForecast: v.pipe(
              v.string(),
              v.description('A detailed textual forecast for the period.'),
            ),
          }),
        ),
        v.description('An array of forecast periods.'),
      ),
    }),
  ),
  v.description('An object representing a zone area forecast.'),
)

export type ZoneForecast = v.InferOutput<typeof ZoneForecastSchema>

export const ZoneForecastGeoJsonSchema = v.intersect([
  GeoJsonFeatureSchema,
  v.partial(v.object({ properties: ZoneForecastSchema })),
])

export type ZoneForecastGeoJson = v.InferOutput<typeof ZoneForecastGeoJsonSchema>

export const ZoneForecastJsonLdSchema = ZoneForecastSchema

export type ZoneForecastJsonLd = v.InferOutput<typeof ZoneForecastJsonLdSchema>

export const AlertAreaParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(AreaCodeSchema),
)
export const AlertCertaintyParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(AlertCertaintySchema),
)
export const AlertCodeParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.pipe(v.string(), v.regex(/^\w{3}$/))),
)
export const AlertEventNameParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9 ]+$/))),
)
export const AlertMessageTypeParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.picklist(['alert', 'update', 'cancel'])),
)
export const AlertPointParamsSchema = PointStringSchema
export const AlertRegionParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(MarineRegionCodeSchema),
)
export const AlertRegionTypeParamsSchema = v.picklist(['land', 'marine'])
export const AlertSeverityParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(AlertSeveritySchema),
)
export const AlertStatusParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.picklist(['actual', 'exercise', 'system', 'test', 'draft'])),
)
export const AlertUrgencyParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(AlertUrgencySchema),
)
export const AlertZoneParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(NWSZoneIDSchema),
)
export const ATSUIdentifierParamsSchema = ATSUIdentifierSchema
export const CallSignParamsSchema = v.string()
export const DateParamsSchema = DateSchema
export const GridpointForecastFeatureFlagsParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.picklist(['forecast_temperature_qv', 'forecast_wind_speed_qv'])),
)
export const GridpointForecastUnitsParamsSchema = GridpointForecastUnitsSchema
export const GridpointWFOParamsSchema = NWSForecastOfficeIdSchema
export const GridpointXParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: 0 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(0),
)
export const GridpointYParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: 0 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(0),
)
export const LatitudeParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number', minimum: -90, maximum: 90, multipleOf: 0.0001 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
  v.minValue(-90),
  v.maxValue(90),
  v.multipleOf(0.0001),
)
export const LongitudeParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number', minimum: -180, maximum: 180, multipleOf: 0.0001 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
  v.minValue(-180),
  v.maxValue(180),
  v.multipleOf(0.0001),
)
export const LimitParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(500),
    ),
    '500',
  ),
  v.metadata({ default: 500 }),
)
export const NWSCenterWeatherServiceUnitIdParamsSchema = NWSCenterWeatherServiceUnitIdSchema
export const NWSOfficeIdParamsSchema = NWSOfficeIdSchema
export const NWSZoneIdParamsSchema = NWSZoneIDSchema
export const ObservationStationIdParamsSchema = v.string()
export const PaginationCursorParamsSchema = v.string()
export const QueryDateParamsSchema = DateSchema
export const QueryStartTimeParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const QueryEndTimeParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const SigmetSequenceNumberParamsSchema = SigmetSequenceNumberSchema
export const TimeParamsSchema = TimeSchema

export const CorrelationIdHeaderSchema = v.string()
export const RequestIdHeaderSchema = v.string()
export const ServerIdHeaderSchema = v.string()
export const XApiKeyHeaderSchema = v.string()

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
  query: v.object({
    active: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    end: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['actual', 'exercise', 'system', 'test', 'draft'])),
      ),
    ),
    message_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['alert', 'update', 'cancel'])),
      ),
    ),
    event: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9 ]+$/))),
      ),
    ),
    code: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.regex(/^\w{3}$/))),
      ),
    ),
    area: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(AreaCodeSchema),
      ),
    ),
    point: v.optional(PointStringSchema),
    region: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(MarineRegionCodeSchema),
      ),
    ),
    region_type: v.optional(v.picklist(['land', 'marine'])),
    zone: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(NWSZoneIDSchema),
      ),
    ),
    urgency: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(AlertUrgencySchema),
      ),
    ),
    severity: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(AlertSeveritySchema),
      ),
    ),
    certainty: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(AlertCertaintySchema),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
        '500',
      ),
      v.metadata({ default: 500 }),
    ),
    cursor: v.optional(v.string()),
  }),
  response: v.union([AlertCollectionGeoJsonSchema, AlertCollectionJsonLdSchema]),
})

export const getAlertsActiveHandler = defineHandler({
  query: v.partial(
    v.object({
      status: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['actual', 'exercise', 'system', 'test', 'draft'])),
      ),
      message_type: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['alert', 'update', 'cancel'])),
      ),
      event: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9 ]+$/))),
      ),
      code: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.regex(/^\w{3}$/))),
      ),
      area: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(AreaCodeSchema),
      ),
      point: PointStringSchema,
      region: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(MarineRegionCodeSchema),
      ),
      region_type: v.picklist(['land', 'marine']),
      zone: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(NWSZoneIDSchema),
      ),
      urgency: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(AlertUrgencySchema),
      ),
      severity: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(AlertSeveritySchema),
      ),
      certainty: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(AlertCertaintySchema),
      ),
    }),
  ),
  response: v.union([ActiveAlertCollectionGeoJsonSchema, ActiveAlertCollectionJsonLdSchema]),
})

export const getAlertsActiveCountHandler = defineHandler({
  response: v.partial(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('The total number of active alerts'),
      ),
      land: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('The total number of active alerts affecting land zones'),
      ),
      marine: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('The total number of active alerts affecting marine zones'),
      ),
      regions: v.pipe(
        v.record(v.string(), v.pipe(v.number(), v.integer(), v.minValue(1))),
        v.description('Active alerts by marine region'),
      ),
      areas: v.pipe(
        v.record(v.string(), v.pipe(v.number(), v.integer(), v.minValue(1))),
        v.description('Active alerts by area (state/territory)'),
      ),
      zones: v.pipe(
        v.record(v.string(), v.pipe(v.number(), v.integer(), v.minValue(1))),
        v.description('Active alerts by NWS public zone or county code'),
      ),
    }),
  ),
})

export const getAlertsActiveZoneZoneIdHandler = defineHandler({
  param: v.object({ zoneId: NWSZoneIDSchema }),
  response: v.union([ActiveAlertCollectionGeoJsonSchema, ActiveAlertCollectionJsonLdSchema]),
})

export const getAlertsActiveAreaAreaHandler = defineHandler({
  param: v.object({ area: AreaCodeSchema }),
  response: v.union([ActiveAlertCollectionGeoJsonSchema, ActiveAlertCollectionJsonLdSchema]),
})

export const getAlertsActiveRegionRegionHandler = defineHandler({
  param: v.object({ region: MarineRegionCodeSchema }),
  response: v.union([ActiveAlertCollectionGeoJsonSchema, ActiveAlertCollectionJsonLdSchema]),
})

export const getAlertsTypesHandler = defineHandler({
  response: v.partial(
    v.object({
      eventTypes: v.pipe(v.array(v.string()), v.description('A list of recognized event types')),
    }),
  ),
})

export const getAlertsIdHandler = defineHandler({
  param: v.object({ id: AlertIdSchema }),
  response: v.union([AlertGeoJsonSchema, AlertJsonLdSchema]),
})

export const getAviationCwsusCwsuIdHandler = defineHandler({
  param: v.object({ cwsuId: NWSCenterWeatherServiceUnitIdSchema }),
  response: OfficeSchema,
})

export const getAviationCwsusCwsuIdCwasHandler = defineHandler({
  param: v.object({ cwsuId: NWSCenterWeatherServiceUnitIdSchema }),
  response: CenterWeatherAdvisoryCollectionGeoJsonSchema,
})

export const getAviationCwsusCwsuIdCwasDateSequenceHandler = defineHandler({
  param: v.object({
    cwsuId: NWSCenterWeatherServiceUnitIdSchema,
    date: DateSchema,
    sequence: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(100),
    ),
  }),
  response: CenterWeatherAdvisoryGeoJsonSchema,
})

export const getAviationSigmetsHandler = defineHandler({
  query: v.partial(
    v.object({
      start: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      end: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      date: DateSchema,
      atsu: ATSUIdentifierSchema,
      sequence: SigmetSequenceNumberSchema,
    }),
  ),
  response: SigmetCollectionGeoJsonSchema,
})

export const getAviationSigmetsAtsuHandler = defineHandler({
  param: v.object({ atsu: ATSUIdentifierSchema }),
  response: SigmetCollectionGeoJsonSchema,
})

export const getAviationSigmetsAtsuDateHandler = defineHandler({
  param: v.object({ atsu: ATSUIdentifierSchema, date: DateSchema }),
  response: SigmetCollectionGeoJsonSchema,
})

export const getAviationSigmetsAtsuDateTimeHandler = defineHandler({
  param: v.object({ atsu: ATSUIdentifierSchema, date: DateSchema, time: TimeSchema }),
  response: SigmetGeoJsonSchema,
})

export const getGlossaryHandler = defineHandler({
  response: v.partial(
    v.object({
      '@context': JsonLdContextSchema,
      glossary: v.pipe(
        v.array(
          v.partial(
            v.object({
              term: v.pipe(v.string(), v.description('The term being defined')),
              definition: v.pipe(v.string(), v.description('A definition for the term')),
            }),
          ),
        ),
        v.description('A list of glossary terms'),
      ),
    }),
  ),
})

export const getGridpointsWfoXYHandler = defineHandler({
  param: v.object({
    wfo: NWSForecastOfficeIdSchema,
    x: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
    ),
    y: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
    ),
  }),
  response: v.union([GridpointGeoJsonSchema, GridpointSchema]),
})

export const getGridpointsWfoXYForecastHandler = defineHandler({
  param: v.object({
    wfo: NWSForecastOfficeIdSchema,
    x: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
    ),
    y: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
    ),
  }),
  query: v.partial(v.object({ units: GridpointForecastUnitsSchema })),
  header: v.partial(
    v.object({
      'feature-flags': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['forecast_temperature_qv', 'forecast_wind_speed_qv'])),
      ),
    }),
  ),
  response: v.union([Gridpoint12hForecastGeoJsonSchema, Gridpoint12hForecastJsonLdSchema]),
})

export const getGridpointsWfoXYForecastHourlyHandler = defineHandler({
  param: v.object({
    wfo: NWSForecastOfficeIdSchema,
    x: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
    ),
    y: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
    ),
  }),
  query: v.partial(v.object({ units: GridpointForecastUnitsSchema })),
  header: v.partial(
    v.object({
      'feature-flags': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['forecast_temperature_qv', 'forecast_wind_speed_qv'])),
      ),
    }),
  ),
  response: v.union([GridpointHourlyForecastGeoJsonSchema, GridpointHourlyForecastJsonLdSchema]),
})

export const getGridpointsWfoXYStationsHandler = defineHandler({
  param: v.object({
    wfo: NWSForecastOfficeIdSchema,
    x: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
    ),
    y: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
    ),
  }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
        '500',
      ),
      v.metadata({ default: 500 }),
    ),
  }),
  response: v.union([
    ObservationStationCollectionGeoJsonSchema,
    ObservationStationCollectionJsonLdSchema,
  ]),
})

export const getIconsSetTimeOfDayFirstHandler = defineHandler({
  param: v.object({ set: v.string(), timeOfDay: v.string(), first: v.string() }),
  query: v.partial(
    v.object({
      size: v.union([
        v.picklist(['small', 'medium', 'large']),
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 10, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(10),
          v.maxValue(500),
        ),
      ]),
      fontsize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 2, maximum: 24 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(2),
        v.maxValue(24),
      ),
    }),
  ),
})

export const getIconsSetTimeOfDayFirstSecondHandler = defineHandler({
  param: v.object({
    set: v.string(),
    timeOfDay: v.string(),
    first: v.string(),
    second: v.string(),
  }),
  query: v.partial(
    v.object({
      size: v.union([
        v.picklist(['small', 'medium', 'large']),
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 10, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(10),
          v.maxValue(500),
        ),
      ]),
      fontsize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 2, maximum: 24 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(2),
        v.maxValue(24),
      ),
    }),
  ),
})

export const getIconsHandler = defineHandler({
  response: v.strictObject({
    '@context': v.optional(JsonLdContextSchema),
    icons: v.record(v.string(), v.strictObject({ description: v.string() })),
  }),
})

export const getThumbnailsSatelliteAreaHandler = defineHandler({
  param: v.object({ area: v.picklist(['a', 'e', 'g', 'h', 'p', 's', 'w']) }),
})

export const getStationsStationIdObservationsHandler = defineHandler({
  param: v.object({ stationId: v.string() }),
  query: v.partial(
    v.object({
      start: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      end: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      cursor: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(500),
      ),
    }),
  ),
  response: v.union([ObservationCollectionGeoJsonSchema, ObservationCollectionJsonLdSchema]),
})

export const getStationsStationIdObservationsLatestHandler = defineHandler({
  param: v.object({ stationId: v.string() }),
  query: v.partial(
    v.object({
      require_qc: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.union([ObservationGeoJsonSchema, ObservationSchema]),
})

export const getStationsStationIdObservationsTimeHandler = defineHandler({
  param: v.object({
    stationId: v.string(),
    time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  response: v.union([ObservationGeoJsonSchema, ObservationSchema]),
})

export const getStationsStationIdTafsHandler = defineHandler({
  param: v.object({ stationId: v.string() }),
  response: v.any(),
})

export const getStationsStationIdTafsDateTimeHandler = defineHandler({
  param: v.object({ stationId: v.string(), date: DateSchema, time: TimeSchema }),
})

export const getStationsHandler = defineHandler({
  query: v.object({
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    state: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(AreaCodeSchema),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
        '500',
      ),
      v.metadata({ default: 500 }),
    ),
    cursor: v.optional(v.string()),
  }),
  response: v.union([
    ObservationStationCollectionGeoJsonSchema,
    ObservationStationCollectionJsonLdSchema,
  ]),
})

export const getStationsStationIdHandler = defineHandler({
  param: v.object({ stationId: v.string() }),
  response: v.union([ObservationStationGeoJsonSchema, ObservationStationJsonLdSchema]),
})

export const getOfficesOfficeIdHandler = defineHandler({
  param: v.object({ officeId: NWSOfficeIdSchema }),
  response: OfficeSchema,
})

export const getOfficesOfficeIdBriefingHandler = defineHandler({
  param: v.object({ officeId: NWSOfficeIdSchema }),
  response: NWSConnectDocumentMetadataSchema,
})

export const getOfficesOfficeIdBriefingDownloadLatestHandler = defineHandler({
  param: v.object({ officeId: NWSOfficeIdSchema }),
})

export const getOfficesOfficeIdBriefingDownloadBriefingIdHandler = defineHandler({
  param: v.object({ officeId: NWSOfficeIdSchema, briefingId: v.string() }),
})

export const getOfficesOfficeIdHeadlinesHeadlineIdHandler = defineHandler({
  param: v.object({ officeId: NWSOfficeIdSchema, headlineId: v.string() }),
  response: OfficeHeadlineSchema,
})

export const getOfficesOfficeIdHeadlinesHandler = defineHandler({
  param: v.object({ officeId: NWSOfficeIdSchema }),
  response: OfficeHeadlineCollectionSchema,
})

export const getOfficesOfficeIdWeatherstoriesHandler = defineHandler({
  param: v.object({ officeId: NWSOfficeIdSchema }),
  response: OfficeWeatherStoryCollectionSchema,
})

export const getOfficesOfficeIdWeatherstoriesDownloadImageIdHandler = defineHandler({
  param: v.object({ officeId: NWSOfficeIdSchema, imageId: v.string() }),
})

export const getPointsLatitudeLongitudeHandler = defineHandler({
  param: v.object({
    latitude: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number', minimum: -90, maximum: 90, multipleOf: 0.0001 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
      v.minValue(-90),
      v.maxValue(90),
      v.multipleOf(0.0001),
    ),
    longitude: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number', minimum: -180, maximum: 180, multipleOf: 0.0001 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
      v.minValue(-180),
      v.maxValue(180),
      v.multipleOf(0.0001),
    ),
  }),
  response: v.union([PointGeoJsonSchema, PointJsonLdSchema]),
})

export const getPointsLatitudeLongitudeRadioHandler = defineHandler({
  param: v.object({
    latitude: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number', minimum: -90, maximum: 90, multipleOf: 0.0001 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
      v.minValue(-90),
      v.maxValue(90),
      v.multipleOf(0.0001),
    ),
    longitude: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number', minimum: -180, maximum: 180, multipleOf: 0.0001 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
      v.minValue(-180),
      v.maxValue(180),
      v.multipleOf(0.0001),
    ),
  }),
})

export const getPointsLatitudeLongitudeStationsHandler = defineHandler({
  param: v.object({
    latitude: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number', minimum: -90, maximum: 90, multipleOf: 0.0001 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
      v.minValue(-90),
      v.maxValue(90),
      v.multipleOf(0.0001),
    ),
    longitude: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number', minimum: -180, maximum: 180, multipleOf: 0.0001 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
      v.minValue(-180),
      v.maxValue(180),
      v.multipleOf(0.0001),
    ),
  }),
})

export const getRadarServersHandler = defineHandler({
  query: v.partial(v.object({ reportingHost: v.string() })),
  response: v.any(),
})

export const getRadarServersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ reportingHost: v.string() })),
  response: v.any(),
})

export const getRadarSpgdsHandler = defineHandler({
  query: v.partial(v.object({ published: ISO8601IntervalSchema })),
  response: v.any(),
})

export const getRadarStationsHandler = defineHandler({
  query: v.partial(
    v.object({
      stationType: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-]+$/))),
      ),
      reportingHost: v.string(),
      host: v.string(),
    }),
  ),
  response: v.any(),
})

export const getRadarStationsStationIdHandler = defineHandler({
  param: v.object({ stationId: v.string() }),
  query: v.partial(v.object({ reportingHost: v.string(), host: v.string() })),
  response: v.any(),
})

export const getRadarStationsStationIdAlarmsHandler = defineHandler({
  param: v.object({ stationId: v.string() }),
  response: v.any(),
})

export const getRadarQueuesHostHandler = defineHandler({
  param: v.object({ host: v.picklist(['rds', 'tds']) }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(50000),
      ),
      arrived: ISO8601IntervalSchema,
      created: ISO8601IntervalSchema,
      published: ISO8601IntervalSchema,
      station: v.string(),
      type: v.string(),
      feed: v.string(),
      resolution: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
    }),
  ),
  response: v.any(),
})

export const getRadarProfilersStationIdHandler = defineHandler({
  param: v.object({ stationId: v.string() }),
  query: v.partial(v.object({ time: ISO8601IntervalSchema, interval: ISO8601DurationSchema })),
  response: v.any(),
})

export const getRadioHandler = defineHandler({
  query: v.partial(v.object({ cursor: v.string() })),
  response: v.any(),
})

export const getRadioCallSignHandler = defineHandler({
  param: v.object({ callSign: v.string() }),
  response: v.any(),
})

export const getRadioCallSignBroadcastHandler = defineHandler({
  param: v.object({ callSign: v.string() }),
})

export const getProductsHandler = defineHandler({
  query: v.partial(
    v.object({
      location: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      start: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      end: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      office: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.regex(/^[A-Z]{4}$/))),
      ),
      wmoid: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.regex(/^[A-Z]{4}\d{2}$/))),
      ),
      type: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.regex(/^\w{3}$/))),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(500),
      ),
    }),
  ),
  response: TextProductCollectionSchema,
})

export const getProductsLocationsHandler = defineHandler({
  response: TextProductLocationCollectionSchema,
})

export const getProductsTypesHandler = defineHandler({ response: TextProductTypeCollectionSchema })

export const getProductsProductIdHandler = defineHandler({
  param: v.object({ productId: v.string() }),
  response: TextProductSchema,
})

export const getProductsTypesTypeIdHandler = defineHandler({
  param: v.object({ typeId: v.string() }),
  response: TextProductCollectionSchema,
})

export const getProductsTypesTypeIdLocationsHandler = defineHandler({
  param: v.object({ typeId: v.string() }),
  response: TextProductLocationCollectionSchema,
})

export const getProductsLocationsLocationIdTypesHandler = defineHandler({
  param: v.object({ locationId: v.string() }),
  response: TextProductTypeCollectionSchema,
})

export const getProductsTypesTypeIdLocationsLocationIdHandler = defineHandler({
  param: v.object({ typeId: v.string(), locationId: v.string() }),
  response: TextProductCollectionSchema,
})

export const getProductsTypesTypeIdLocationsLocationIdLatestHandler = defineHandler({
  param: v.object({ typeId: v.string(), locationId: v.string() }),
  response: TextProductSchema,
})

export const getZonesHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(NWSZoneIDSchema),
      ),
      area: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(AreaCodeSchema),
      ),
      region: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(RegionCodeSchema),
      ),
      type: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(NWSZoneTypeSchema),
      ),
      point: PointStringSchema,
      include_geometry: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      effective: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: v.union([ZoneCollectionGeoJsonSchema, ZoneCollectionJsonLdSchema]),
})

export const getZonesTypeHandler = defineHandler({
  param: v.object({ type: NWSZoneTypeSchema }),
  query: v.partial(
    v.object({
      id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(NWSZoneIDSchema),
      ),
      area: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(AreaCodeSchema),
      ),
      region: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(RegionCodeSchema),
      ),
      type: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(NWSZoneTypeSchema),
      ),
      point: PointStringSchema,
      include_geometry: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      effective: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: v.union([ZoneCollectionGeoJsonSchema, ZoneCollectionJsonLdSchema]),
})

export const getZonesTypeZoneIdHandler = defineHandler({
  param: v.object({ type: NWSZoneTypeSchema, zoneId: NWSZoneIDSchema }),
  query: v.partial(
    v.object({
      effective: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: v.union([ZoneGeoJsonSchema, ZoneSchema]),
})

export const getZonesTypeZoneIdForecastHandler = defineHandler({
  param: v.object({ type: v.string(), zoneId: NWSZoneIDSchema }),
  response: v.union([ZoneForecastGeoJsonSchema, ZoneForecastSchema]),
})

export const getZonesTypeZoneIdRadioHandler = defineHandler({
  param: v.object({ type: v.literal('county'), zoneId: NWSZoneIDSchema }),
  response: v.any(),
})

export const getZonesForecastZoneIdObservationsHandler = defineHandler({
  param: v.object({ zoneId: NWSZoneIDSchema }),
  query: v.partial(
    v.object({
      start: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      end: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(500),
      ),
    }),
  ),
  response: v.union([ObservationCollectionGeoJsonSchema, ObservationCollectionJsonLdSchema]),
})

export const getZonesForecastZoneIdStationsHandler = defineHandler({
  param: v.object({ zoneId: NWSZoneIDSchema }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
        '500',
      ),
      v.metadata({ default: 500 }),
    ),
    cursor: v.optional(v.string()),
  }),
  response: v.union([
    ObservationStationCollectionGeoJsonSchema,
    ObservationStationCollectionJsonLdSchema,
  ]),
})
