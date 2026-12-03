import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AclGroupOriginOutputSchema = v.object({
  created_at: v.pipe(v.number(), v.integer()),
  origin: v.string(),
  self: v.string(),
  status: v.picklist(['INACTIVE', 'ACTIVE', 'EXPIRED']),
  updated_at: v.pipe(v.number(), v.integer()),
})

export type AclGroupOriginOutput = v.InferOutput<typeof AclGroupOriginOutputSchema>

export const AclGroupOriginCollectionOutputSchema = v.object({
  lists: v.array(AclGroupOriginOutputSchema),
  self: v.string(),
})

export type AclGroupOriginCollectionOutput = v.InferOutput<
  typeof AclGroupOriginCollectionOutputSchema
>

export const AclListCollectionOutputSchema = v.object({
  asns: v.optional(v.array(v.string()), []),
  cidrs: v.optional(v.array(v.string()), []),
  continents: v.optional(v.array(v.string()), []),
  countries: v.optional(v.array(v.string()), []),
  datacenters: v.optional(v.array(v.string()), []),
  reported: v.optional(v.array(v.string())),
  self: v.string(),
})

export type AclListCollectionOutput = v.InferOutput<typeof AclListCollectionOutputSchema>

export const V1ModelsTokenSourceOutputSchema = v.object({
  address: v.string(),
  body: v.string(),
  method: v.string(),
  status_code: v.pipe(v.number(), v.integer()),
  ua_string: v.string(),
  uri: v.string(),
})

export type V1ModelsTokenSourceOutput = v.InferOutput<typeof V1ModelsTokenSourceOutputSchema>

export const ActivityOutputSchema = v.object({
  created_at: v.pipe(v.number(), v.integer()),
  data: v.object({}),
  description: v.string(),
  event: v.string(),
  self: v.string(),
  source: V1ModelsTokenSourceOutputSchema,
})

export type ActivityOutput = v.InferOutput<typeof ActivityOutputSchema>

export const ActivityCollectionOutputSchema = v.object({
  activities: v.array(ActivityOutputSchema),
  page: v.pipe(v.number(), v.integer()),
  page_size: v.pipe(v.number(), v.integer()),
  self: v.string(),
})

export type ActivityCollectionOutput = v.InferOutput<typeof ActivityCollectionOutputSchema>

export const AutonomousSystemOutputSchema = v.object({
  country_code: v.picklist([
    'AF',
    'AP',
    'AX',
    'AL',
    'DZ',
    'AS',
    'AD',
    'AO',
    'AI',
    'AQ',
    'AG',
    'AR',
    'AM',
    'AW',
    'AU',
    'AT',
    'AZ',
    'BS',
    'BH',
    'BD',
    'BB',
    'BY',
    'BE',
    'BZ',
    'BJ',
    'BM',
    'BT',
    'BO',
    'BQ',
    'BA',
    'BW',
    'BV',
    'BR',
    'IO',
    'BN',
    'BG',
    'BF',
    'BI',
    'CV',
    'KH',
    'CM',
    'CA',
    'KY',
    'CF',
    'TD',
    'CL',
    'CN',
    'CX',
    'CC',
    'CO',
    'KM',
    'CG',
    'CD',
    'CK',
    'CR',
    'CI',
    'HR',
    'CU',
    'CW',
    'CY',
    'CZ',
    'DK',
    'DJ',
    'DM',
    'DO',
    'EC',
    'EG',
    'SV',
    'GQ',
    'ER',
    'EE',
    'ET',
    'FK',
    'FO',
    'FJ',
    'FI',
    'FR',
    'GF',
    'PF',
    'TF',
    'GA',
    'GM',
    'GE',
    'DE',
    'GH',
    'GI',
    'GR',
    'GL',
    'GD',
    'GP',
    'GU',
    'GT',
    'GG',
    'GN',
    'GW',
    'GY',
    'HT',
    'HM',
    'VA',
    'HN',
    'HK',
    'HU',
    'IS',
    'IN',
    'ID',
    'IR',
    'IQ',
    'IE',
    'IM',
    'IL',
    'IT',
    'JM',
    'JP',
    'JE',
    'JO',
    'KZ',
    'KE',
    'KI',
    'KP',
    'KR',
    'KW',
    'KG',
    'LA',
    'LV',
    'LB',
    'LS',
    'LR',
    'LY',
    'LI',
    'LT',
    'LU',
    'MO',
    'MK',
    'MG',
    'MW',
    'MY',
    'MV',
    'ML',
    'MT',
    'MH',
    'MQ',
    'MR',
    'MU',
    'YT',
    'MX',
    'FM',
    'MD',
    'MC',
    'MN',
    'ME',
    'MS',
    'MA',
    'MZ',
    'MM',
    'NA',
    'NR',
    'NP',
    'NL',
    'NC',
    'NZ',
    'NI',
    'NE',
    'NG',
    'NU',
    'NF',
    'MP',
    'NO',
    'OM',
    'PK',
    'PW',
    'PS',
    'PA',
    'PG',
    'PY',
    'PE',
    'PH',
    'PN',
    'PL',
    'PT',
    'PR',
    'QA',
    'RE',
    'RO',
    'RU',
    'RW',
    'BL',
    'SH',
    'KN',
    'LC',
    'MF',
    'PM',
    'VC',
    'WS',
    'SM',
    'ST',
    'SA',
    'SN',
    'RS',
    'SC',
    'SL',
    'SG',
    'SX',
    'SK',
    'SI',
    'SB',
    'SO',
    'ZA',
    'GS',
    'SS',
    'ES',
    'LK',
    'SD',
    'SR',
    'SJ',
    'SZ',
    'SE',
    'CH',
    'SY',
    'TW',
    'TJ',
    'TZ',
    'TH',
    'TL',
    'TG',
    'TK',
    'TO',
    'TT',
    'TN',
    'TR',
    'TM',
    'TC',
    'TV',
    'UG',
    'UA',
    'AE',
    'GB',
    'US',
    'UM',
    'UY',
    'UZ',
    'VU',
    'VE',
    'VN',
    'VG',
    'VI',
    'WF',
    'EH',
    'YE',
    'ZM',
    'ZW',
    'ZZ',
    'EU',
    'RESERVED BY RFC6793',
  ]),
  description: v.optional(v.string()),
  name: v.string(),
  prefixes: v.string(),
  registry: v.string(),
  registry_date: v.optional(v.pipe(v.string(), v.regex(/^(\d{4})(\d{2})(\d{2})$/))),
  risk: v.optional(v.picklist(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH'])),
  score: v.optional(v.pipe(v.number(), v.integer())),
  self: v.optional(v.string()),
  status: v.string(),
})

export type AutonomousSystemOutput = v.InferOutput<typeof AutonomousSystemOutputSchema>

export const AutonomousSystemPrefixOutputSchema = v.pipe(
  v.object({
    asn: v.optional(v.string()),
    description: v.string(),
    mantainer: v.string(),
    object_type: v.string(),
    registry_date: v.optional(v.pipe(v.string(), v.regex(/^(\d{4})(\d{2})(\d{2})$/))),
    registry_status: v.optional(v.string()),
    risk: v.optional(v.picklist(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH'])),
    score: v.optional(v.pipe(v.number(), v.integer())),
    self: v.optional(v.string()),
  }),
  v.description('AutonomousSystemPrefixResponse class to return the information to the user'),
)

export type AutonomousSystemPrefixOutput = v.InferOutput<typeof AutonomousSystemPrefixOutputSchema>

export const AutonomousSystemPrefixesOutputSchema = v.object({
  asn: v.optional(v.string()),
  prefixes_v4: v.array(AutonomousSystemPrefixOutputSchema),
  prefixes_v6: v.array(AutonomousSystemPrefixOutputSchema),
  self: v.string(),
})

export type AutonomousSystemPrefixesOutput = v.InferOutput<
  typeof AutonomousSystemPrefixesOutputSchema
>

export const AutonomousSystemRegistryOutputSchema = v.pipe(
  v.object({ code: v.string(), name: v.string(), self: v.string() }),
  v.description('The Registry information'),
)

export type AutonomousSystemRegistryOutput = v.InferOutput<
  typeof AutonomousSystemRegistryOutputSchema
>

export const AutonomousSystemStatusOutputSchema = v.pipe(
  v.object({ code: v.string(), name: v.string(), self: v.string() }),
  v.description('The Status information'),
)

export type AutonomousSystemStatusOutput = v.InferOutput<typeof AutonomousSystemStatusOutputSchema>

export const BodyAssessIpSetCsvV1AssessIpCsvPostSchema = v.object({
  csv_file: v.pipe(v.file(), v.description('The CSV file with the IP addresses')),
})

export type BodyAssessIpSetCsvV1AssessIpCsvPost = v.InferOutput<
  typeof BodyAssessIpSetCsvV1AssessIpCsvPostSchema
>

export const BodyAssessIpSetCsvV1GeoCsvPostSchema = v.object({
  csv_file: v.pipe(v.file(), v.description('The CSV file with the IP addresses')),
})

export type BodyAssessIpSetCsvV1GeoCsvPost = v.InferOutput<
  typeof BodyAssessIpSetCsvV1GeoCsvPostSchema
>

export const BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPutSchema = v.object({
  status: v.pipe(
    v.picklist(['ACTIVE', 'INACTIVE']),
    v.description('The status of the list. ACTIVE or INACTIVE'),
  ),
})

export type BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPut = v.InferOutput<
  typeof BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPutSchema
>

export const BodyChangeStatusOfTheDenylistV1DenylistPublicDenylistIdPutSchema = v.object({
  status: v.pipe(
    v.picklist(['ACTIVE', 'INACTIVE']),
    v.description('The status of the list. ACTIVE or INACTIVE'),
  ),
})

export type BodyChangeStatusOfTheDenylistV1DenylistPublicDenylistIdPut = v.InferOutput<
  typeof BodyChangeStatusOfTheDenylistV1DenylistPublicDenylistIdPutSchema
>

export const BodyChangeStatusOfTheOriginAllowlistV1AllowlistPrivateAllowlistIdOriginPutSchema =
  v.object({
    origin: v.pipe(
      v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
      v.description('The protocol and domain of the origin to change the status'),
    ),
    status: v.pipe(
      v.picklist(['ACTIVE', 'INACTIVE', 'DELETED']),
      v.description('The status of the list. ACTIVE, INACTIVE, DELETED'),
    ),
  })

export type BodyChangeStatusOfTheOriginAllowlistV1AllowlistPrivateAllowlistIdOriginPut =
  v.InferOutput<
    typeof BodyChangeStatusOfTheOriginAllowlistV1AllowlistPrivateAllowlistIdOriginPutSchema
  >

export const BodyChangeStatusOfTheOriginAllowlistV1AllowlistPublicAllowlistIdOriginPutSchema =
  v.object({
    origin: v.pipe(
      v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
      v.description('The protocol and domain of the origin to change the status'),
    ),
    status: v.pipe(
      v.picklist(['ACTIVE', 'INACTIVE', 'DELETED']),
      v.description('The status of the list. ACTIVE, INACTIVE, DELETED'),
    ),
  })

export type BodyChangeStatusOfTheOriginAllowlistV1AllowlistPublicAllowlistIdOriginPut =
  v.InferOutput<
    typeof BodyChangeStatusOfTheOriginAllowlistV1AllowlistPublicAllowlistIdOriginPutSchema
  >

export const BodyChangeStatusOfTheOriginDenylistV1DenylistPrivateDenylistIdOriginPutSchema =
  v.object({
    origin: v.pipe(
      v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
      v.description('The protocol and domain of the origin to change the status'),
    ),
    status: v.pipe(
      v.picklist(['ACTIVE', 'INACTIVE', 'DELETED']),
      v.description('The status of the list. ACTIVE, INACTIVE, DELETED'),
    ),
  })

export type BodyChangeStatusOfTheOriginDenylistV1DenylistPrivateDenylistIdOriginPut = v.InferOutput<
  typeof BodyChangeStatusOfTheOriginDenylistV1DenylistPrivateDenylistIdOriginPutSchema
>

export const BodyChangeStatusOfTheOriginDenylistV1DenylistPublicDenylistIdOriginPutSchema =
  v.object({
    origin: v.pipe(
      v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
      v.description('The protocol and domain of the origin to change the status'),
    ),
    status: v.pipe(
      v.picklist(['ACTIVE', 'INACTIVE', 'DELETED']),
      v.description('The status of the list. ACTIVE, INACTIVE, DELETED'),
    ),
  })

export type BodyChangeStatusOfTheOriginDenylistV1DenylistPublicDenylistIdOriginPut = v.InferOutput<
  typeof BodyChangeStatusOfTheOriginDenylistV1DenylistPublicDenylistIdOriginPutSchema
>

export const PrivateAclGroupListInputSchema = v.object({
  description: v.string(),
  name: v.string(),
  resource_type: v.picklist([
    'UNKNOWN',
    'CIDR',
    'COUNTRY',
    'CONTINENT',
    'AS',
    'DATACENTER',
    'USERAGENT',
  ]),
  tags: v.array(v.pipe(v.string(), v.regex(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/))),
  ttl: v.optional(v.pipe(v.number(), v.integer())),
})

export type PrivateAclGroupListInput = v.InferOutput<typeof PrivateAclGroupListInputSchema>

export const BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePostSchema = v.object({
  payload: v.pipe(
    PrivateAclGroupListInputSchema,
    v.description('The information needed to create a new allowlist'),
  ),
})

export type BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePost = v.InferOutput<
  typeof BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePostSchema
>

export const BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePostSchema = v.object({
  payload: v.pipe(
    PrivateAclGroupListInputSchema,
    v.description('The information needed to create a new denylist'),
  ),
})

export type BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePost = v.InferOutput<
  typeof BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePostSchema
>

export const BodyDeleteTokenV1OriginTokenDeleteSchema = v.object({ origin_token_id: v.string() })

export type BodyDeleteTokenV1OriginTokenDelete = v.InferOutput<
  typeof BodyDeleteTokenV1OriginTokenDeleteSchema
>

export const BodyDisableOriginTokenV1OriginTokenDisablePutSchema = v.object({
  origin_token_id: v.string(),
})

export type BodyDisableOriginTokenV1OriginTokenDisablePut = v.InferOutput<
  typeof BodyDisableOriginTokenV1OriginTokenDisablePutSchema
>

export const BodyEnableOriginTokenV1OriginTokenEnablePutSchema = v.object({
  origin_token_id: v.string(),
})

export type BodyEnableOriginTokenV1OriginTokenEnablePut = v.InferOutput<
  typeof BodyEnableOriginTokenV1OriginTokenEnablePutSchema
>

export const BodyParseUserAgentsCsvV1UaCsvPostSchema = v.object({
  csv_file: v.pipe(v.file(), v.description('The CSV file with the User Agents to parse')),
})

export type BodyParseUserAgentsCsvV1UaCsvPost = v.InferOutput<
  typeof BodyParseUserAgentsCsvV1UaCsvPostSchema
>

export const BodyQueryAsnPrefixInformationV1AsnPrefixPostSchema = v.object({ prefix: v.string() })

export type BodyQueryAsnPrefixInformationV1AsnPrefixPost = v.InferOutput<
  typeof BodyQueryAsnPrefixInformationV1AsnPrefixPostSchema
>

export const BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPostSchema = v.object({
  prefix: v.string(),
})

export type BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPost = v.InferOutput<
  typeof BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPostSchema
>

export const BodyQueryOriginStatusV1OriginStatusPostSchema = v.partial(
  v.object({
    address: v.pipe(
      v.union([v.pipe(v.string(), v.ipv4()), v.pipe(v.string(), v.ipv6())]),
      v.description('The IP address to query the status'),
    ),
    cookie_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The cookie id to query the status'),
    ),
  }),
)

export type BodyQueryOriginStatusV1OriginStatusPost = v.InferOutput<
  typeof BodyQueryOriginStatusV1OriginStatusPostSchema
>

export const BodyQueryOriginTokenInfoV1OriginTokenPostSchema = v.object({
  origin_token_id: v.string(),
})

export type BodyQueryOriginTokenInfoV1OriginTokenPost = v.InferOutput<
  typeof BodyQueryOriginTokenInfoV1OriginTokenPostSchema
>

export const BodyUpdateConfigurationOriginV1OriginPutSchema = v.object({
  config: v.optional(
    v.pipe(v.object({}), v.description('The configuration information to store in the origin.')),
  ),
  origin: v.pipe(v.string(), v.description('The origin site to modify the configruation')),
})

export type BodyUpdateConfigurationOriginV1OriginPut = v.InferOutput<
  typeof BodyUpdateConfigurationOriginV1OriginPutSchema
>

export const BodyUpdatePrivateAllowlistOfTheUserV1AllowlistPrivateAllowlistIdPutSchema = v.partial(
  v.object({
    description: v.pipe(
      v.string(),
      v.description('The human readable full description of the list'),
    ),
    name: v.pipe(v.string(), v.description('The name of the list')),
    tags: v.pipe(
      v.array(v.pipe(v.string(), v.regex(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/))),
      v.description('The list of tags to associate with the list'),
    ),
    ttl: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Optional. The Time To Live (TTL) of a resource in the list in seconds.'),
    ),
  }),
)

export type BodyUpdatePrivateAllowlistOfTheUserV1AllowlistPrivateAllowlistIdPut = v.InferOutput<
  typeof BodyUpdatePrivateAllowlistOfTheUserV1AllowlistPrivateAllowlistIdPutSchema
>

export const BodyUpdatePrivateContentOfTheAllowlistOfTheUserV1AllowlistPrivateAllowlistIdContentPutSchema =
  v.partial(
    v.object({
      append: v.pipe(
        v.array(v.string()),
        v.description('The name of the resources to append to the allowlist'),
      ),
      remove: v.pipe(
        v.array(v.string()),
        v.description('The name of the resources to remove from the allowlist'),
      ),
    }),
  )

export type BodyUpdatePrivateContentOfTheAllowlistOfTheUserV1AllowlistPrivateAllowlistIdContentPut =
  v.InferOutput<
    typeof BodyUpdatePrivateContentOfTheAllowlistOfTheUserV1AllowlistPrivateAllowlistIdContentPutSchema
  >

export const BodyUpdatePrivateContentOfTheDenylistOfTheUserV1DenylistPrivateDenylistIdContentPutSchema =
  v.partial(
    v.object({
      append: v.pipe(
        v.array(v.string()),
        v.description('The name of the resources to append to the denylist'),
      ),
      remove: v.pipe(
        v.array(v.string()),
        v.description('The name of the resources to remove from the denylist'),
      ),
    }),
  )

export type BodyUpdatePrivateContentOfTheDenylistOfTheUserV1DenylistPrivateDenylistIdContentPut =
  v.InferOutput<
    typeof BodyUpdatePrivateContentOfTheDenylistOfTheUserV1DenylistPrivateDenylistIdContentPutSchema
  >

export const BodyUpdatePrivateDenylistOfTheUserV1DenylistPrivateDenylistIdPutSchema = v.partial(
  v.object({
    description: v.pipe(
      v.string(),
      v.description('The human readable full description of the list'),
    ),
    name: v.pipe(v.string(), v.description('The name of the list')),
    tags: v.pipe(
      v.array(v.pipe(v.string(), v.regex(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/))),
      v.description('The list of tags to associate with the list'),
    ),
    ttl: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Optional. The Time To Live (TTL) of a resource in the list in seconds.'),
    ),
  }),
)

export type BodyUpdatePrivateDenylistOfTheUserV1DenylistPrivateDenylistIdPut = v.InferOutput<
  typeof BodyUpdatePrivateDenylistOfTheUserV1DenylistPrivateDenylistIdPutSchema
>

export const DatacenterOutputSchema = v.object({
  asn: v.string(),
  description: v.optional(v.string()),
  name: v.string(),
  prefixes: v.string(),
  risk: v.optional(v.picklist(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH'])),
  score: v.optional(v.pipe(v.number(), v.integer())),
  self: v.string(),
  source: v.string(),
  status: v.optional(v.picklist(['disabled', 'enabled']), 'enabled'),
})

export type DatacenterOutput = v.InferOutput<typeof DatacenterOutputSchema>

export const DatacenterPrefixOutputSchema = v.object({
  datacenter: v.string(),
  ip_abuse_total: v.optional(v.pipe(v.number(), v.integer()), 0),
  max_score: v.optional(v.pipe(v.number(), v.integer()), 0),
  min_score: v.optional(v.pipe(v.number(), v.integer()), 0),
  risk: v.optional(v.picklist(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH'])),
  score: v.optional(v.pipe(v.number(), v.integer())),
  self: v.optional(v.string()),
})

export type DatacenterPrefixOutput = v.InferOutput<typeof DatacenterPrefixOutputSchema>

export const DatacenterPrefixesOutputSchema = v.object({
  prefixes_v4: v.array(DatacenterPrefixOutputSchema),
  prefixes_v6: v.array(DatacenterPrefixOutputSchema),
  self: v.string(),
})

export type DatacenterPrefixesOutput = v.InferOutput<typeof DatacenterPrefixesOutputSchema>

export const DatasetTypeOutputSchema = v.pipe(
  v.object({
    description: v.string(),
    items: v.pipe(v.number(), v.integer()),
    name: v.string(),
    self: v.string(),
    status: v.picklist(['ENABLED', 'DISABLED']),
    type: v.picklist(['ip', 'domain']),
  }),
  v.description('The Status information'),
)

export type DatasetTypeOutput = v.InferOutput<typeof DatasetTypeOutputSchema>

export const DatasetTypeCollectionOutputSchema = v.object({
  self: v.string(),
  types: v.array(DatasetTypeOutputSchema),
})

export type DatasetTypeCollectionOutput = v.InferOutput<typeof DatasetTypeCollectionOutputSchema>

export const DeviceOutputSchema = v.object({ code: v.string(), description: v.string() })

export type DeviceOutput = v.InferOutput<typeof DeviceOutputSchema>

export const FamilyOutputSchema = v.object({ code: v.string(), description: v.string() })

export type FamilyOutput = v.InferOutput<typeof FamilyOutputSchema>

export const GeoIPOutputSchema = v.object({
  accuracy_radius: v.number(),
  asn_country_iso_code: v.string(),
  city_geoname_code: v.pipe(v.number(), v.integer()),
  city_name: v.string(),
  continent_code: v.string(),
  country_iso_code: v.string(),
  hostnames: v.array(v.string()),
  latitude: v.number(),
  longitude: v.number(),
  postal_code: v.string(),
  region_geoname_code: v.pipe(v.number(), v.integer()),
  region_name: v.string(),
  self: v.optional(v.string()),
  time_zone: v.string(),
})

export type GeoIPOutput = v.InferOutput<typeof GeoIPOutputSchema>

export const GeoIPCollectionOutputSchema = v.object({
  results: v.array(GeoIPOutputSchema),
  self: v.string(),
})

export type GeoIPCollectionOutput = v.InferOutput<typeof GeoIPCollectionOutputSchema>

export const ValidationErrorSchema = v.object({
  loc: v.array(v.union([v.string(), v.pipe(v.number(), v.integer())])),
  msg: v.string(),
  type: v.string(),
})

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = v.partial(
  v.object({ detail: v.array(ValidationErrorSchema) }),
)

export type HTTPValidationError = v.InferOutput<typeof HTTPValidationErrorSchema>

export const IPAssessmentOutputSchema = v.object({
  allowlisted: v.string(),
  asn: v.string(),
  asn_prefix: v.string(),
  datacenter: v.string(),
  datacenter_prefix: v.string(),
  datasets: v.array(v.string()),
  denylisted: v.string(),
  first_appearance: v.array(v.string()),
  last_appearance: v.array(v.string()),
  reason: v.string(),
  risk: v.picklist(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH']),
  score: v.optional(v.pipe(v.number(), v.integer())),
  self: v.optional(v.string()),
  sources: v.array(v.string()),
})

export type IPAssessmentOutput = v.InferOutput<typeof IPAssessmentOutputSchema>

export const IPAssessmentCollectionOutputSchema = v.object({
  results: v.array(IPAssessmentOutputSchema),
  self: v.string(),
})

export type IPAssessmentCollectionOutput = v.InferOutput<typeof IPAssessmentCollectionOutputSchema>

export const IPListOutputSchema = v.object({
  dataset: v.string(),
  expiry: v.pipe(v.number(), v.integer()),
  last_report: v.pipe(v.number(), v.integer()),
  protocol: v.picklist(['ALL', 'IPV4', 'IPV6']),
  self: v.string(),
  tags: v.optional(v.array(v.pipe(v.string(), v.regex(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/)))),
  total_reports: v.pipe(v.number(), v.integer()),
})

export type IPListOutput = v.InferOutput<typeof IPListOutputSchema>

export const IPListCollectionOutputSchema = v.object({
  addresses: v.array(IPListOutputSchema),
  self: v.string(),
})

export type IPListCollectionOutput = v.InferOutput<typeof IPListCollectionOutputSchema>

export const IPLogOutputSchema = v.pipe(
  v.looseObject({
    action: v.picklist(['ADD', 'DELETE']),
    cidr: v.optional(v.string()),
    dataset: v.string(),
    lapse: v.picklist(['1H', '6H', '12H', '1D', '7D', '30D', '90D', '180D', '365D']),
    risk: v.picklist(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH']),
    score: v.optional(v.pipe(v.number(), v.integer())),
    self: v.optional(v.string()),
    source: v.string(),
    timestamp: v.pipe(v.number(), v.integer()),
  }),
  v.check((input) => ['debug'].every((key) => key in input)),
)

export type IPLogOutput = v.InferOutput<typeof IPLogOutputSchema>

export const IPLogCollectionOutputSchema = v.pipe(
  v.looseObject({ logs: v.array(IPLogOutputSchema), self: v.optional(v.string()) }),
  v.check((input) => ['debug'].every((key) => key in input)),
)

export type IPLogCollectionOutput = v.InferOutput<typeof IPLogCollectionOutputSchema>

export const OSOutputSchema = v.object({
  code: v.string(),
  description: v.string(),
  family: v.string(),
  vendor: v.string(),
})

export type OSOutput = v.InferOutput<typeof OSOutputSchema>

export const OriginAddressStatusOutputSchema = v.object({
  address: v.string(),
  created_at: v.optional(v.pipe(v.number(), v.integer())),
  expiry: v.optional(v.pipe(v.number(), v.integer())),
  log_id: v.optional(v.string()),
  status: v.string(),
  updated_at: v.optional(v.pipe(v.number(), v.integer())),
})

export type OriginAddressStatusOutput = v.InferOutput<typeof OriginAddressStatusOutputSchema>

export const OriginAddressStatusCollectionOutputSchema = v.object({
  addresses: v.array(OriginAddressStatusOutputSchema),
  page: v.pipe(v.number(), v.integer()),
  page_size: v.pipe(v.number(), v.integer()),
  self: v.string(),
})

export type OriginAddressStatusCollectionOutput = v.InferOutput<
  typeof OriginAddressStatusCollectionOutputSchema
>

export const OriginClientAnalysisOutputSchema = v.object({
  client_browser: v.pipe(v.number(), v.integer()),
  client_crawler: v.pipe(v.number(), v.integer()),
  client_email: v.pipe(v.number(), v.integer()),
  client_library: v.pipe(v.number(), v.integer()),
  client_mobile_browser: v.pipe(v.number(), v.integer()),
  client_multimedia_player: v.pipe(v.number(), v.integer()),
  client_offline_browser: v.pipe(v.number(), v.integer()),
  client_total: v.pipe(v.number(), v.integer()),
  client_ua_anonymizer: v.pipe(v.number(), v.integer()),
  client_unrecognized: v.pipe(v.number(), v.integer()),
  client_validator: v.pipe(v.number(), v.integer()),
  client_wap_browser: v.pipe(v.number(), v.integer()),
  crawler_feed_fetcher: v.pipe(v.number(), v.integer()),
  crawler_link_checker: v.pipe(v.number(), v.integer()),
  crawler_marketing: v.pipe(v.number(), v.integer()),
  crawler_screenshot_creator: v.pipe(v.number(), v.integer()),
  crawler_search_engine_bot: v.pipe(v.number(), v.integer()),
  crawler_site_monitor: v.pipe(v.number(), v.integer()),
  crawler_speed_tester: v.pipe(v.number(), v.integer()),
  crawler_tool: v.pipe(v.number(), v.integer()),
  crawler_total: v.pipe(v.number(), v.integer()),
  crawler_uncategorised: v.pipe(v.number(), v.integer()),
  crawler_unrecognized: v.pipe(v.number(), v.integer()),
  crawler_virus_scanner: v.pipe(v.number(), v.integer()),
  crawler_vulnerability_scanner: v.pipe(v.number(), v.integer()),
  crawler_web_scraper: v.pipe(v.number(), v.integer()),
  timestamp: v.pipe(v.number(), v.integer()),
  total: v.pipe(v.number(), v.integer()),
})

export type OriginClientAnalysisOutput = v.InferOutput<typeof OriginClientAnalysisOutputSchema>

export const OriginClientAnalysisCollectionOutputSchema = v.object({
  data: v.array(OriginClientAnalysisOutputSchema),
  from_timestamp: v.pipe(v.number(), v.integer()),
  interval: v.string(),
  self: v.string(),
  to_timestamp: v.pipe(v.number(), v.integer()),
})

export type OriginClientAnalysisCollectionOutput = v.InferOutput<
  typeof OriginClientAnalysisCollectionOutputSchema
>

export const OriginOutputSchema = v.object({
  actions: v.string(),
  addresses: v.string(),
  config: v.object({}),
  cookies: v.string(),
  created_at: v.pipe(v.number(), v.integer()),
  logs: v.string(),
  origin: v.string(),
  scripts: v.string(),
  self: v.string(),
  status: v.picklist(['ENABLED', 'DISABLED']),
  token: v.string(),
  updated_at: v.pipe(v.number(), v.integer()),
})

export type OriginOutput = v.InferOutput<typeof OriginOutputSchema>

export const OriginCollectionOutputSchema = v.object({
  origins: v.array(OriginOutputSchema),
  self: v.string(),
})

export type OriginCollectionOutput = v.InferOutput<typeof OriginCollectionOutputSchema>

export const OriginCookieIdStatusOutputSchema = v.object({
  cookie_id: v.string(),
  created_at: v.optional(v.pipe(v.number(), v.integer())),
  expiry: v.optional(v.pipe(v.number(), v.integer())),
  log_id: v.optional(v.string()),
  status: v.string(),
  updated_at: v.optional(v.pipe(v.number(), v.integer())),
})

export type OriginCookieIdStatusOutput = v.InferOutput<typeof OriginCookieIdStatusOutputSchema>

export const OriginCookieIdStatusCollectionOutputSchema = v.object({
  cookie_ids: v.array(OriginCookieIdStatusOutputSchema),
  page: v.pipe(v.number(), v.integer()),
  page_size: v.pipe(v.number(), v.integer()),
  self: v.string(),
})

export type OriginCookieIdStatusCollectionOutput = v.InferOutput<
  typeof OriginCookieIdStatusCollectionOutputSchema
>

export const OriginScriptsOutputSchema = v.object({ detection: v.string(), self: v.string() })

export type OriginScriptsOutput = v.InferOutput<typeof OriginScriptsOutputSchema>

export const OriginStatusDetailsOutputSchema = v.object({
  cardinality: v.pipe(v.number(), v.integer()),
  description: v.string(),
  self: v.string(),
  status: v.string(),
})

export type OriginStatusDetailsOutput = v.InferOutput<typeof OriginStatusDetailsOutputSchema>

export const OriginStatusDetailsCollectionOutputSchema = v.object({
  list: v.array(OriginStatusDetailsOutputSchema),
  self: v.string(),
})

export type OriginStatusDetailsCollectionOutput = v.InferOutput<
  typeof OriginStatusDetailsCollectionOutputSchema
>

export const OriginStatusOutputSchema = v.object({
  address: v.optional(OriginAddressStatusOutputSchema),
  cookie_id: v.optional(OriginCookieIdStatusOutputSchema),
  self: v.string(),
})

export type OriginStatusOutput = v.InferOutput<typeof OriginStatusOutputSchema>

export const OriginTokenOutputSchema = v.object({
  created_at: v.pipe(v.number(), v.integer()),
  origin: v.string(),
  region_id: v.string(),
  self: v.string(),
  status: v.picklist(['ENABLED', 'DISABLED']),
  updated_at: v.pipe(v.number(), v.integer()),
})

export type OriginTokenOutput = v.InferOutput<typeof OriginTokenOutputSchema>

export const OriginTokenCollectionOutputSchema = v.object({
  self: v.string(),
  tokens: v.array(OriginTokenOutputSchema),
})

export type OriginTokenCollectionOutput = v.InferOutput<typeof OriginTokenCollectionOutputSchema>

export const OriginTokenInputSchema = v.object({ origin: v.string() })

export type OriginTokenInput = v.InferOutput<typeof OriginTokenInputSchema>

export const OriginTrafficAnalysisOutputSchema = v.object({
  asn_risky: v.pipe(v.number(), v.integer()),
  bots: v.pipe(v.number(), v.integer()),
  datacenters: v.pipe(v.number(), v.integer()),
  denylists: v.pipe(v.number(), v.integer()),
  network_country_mismatches: v.pipe(v.number(), v.integer()),
  score_high: v.pipe(v.number(), v.integer()),
  timestamp: v.pipe(v.number(), v.integer()),
  total: v.pipe(v.number(), v.integer()),
  webdrivers: v.pipe(v.number(), v.integer()),
})

export type OriginTrafficAnalysisOutput = v.InferOutput<typeof OriginTrafficAnalysisOutputSchema>

export const OriginTrafficAnalysisCollectionOutputSchema = v.object({
  data: v.array(OriginTrafficAnalysisOutputSchema),
  from_timestamp: v.pipe(v.number(), v.integer()),
  interval: v.string(),
  self: v.string(),
  to_timestamp: v.pipe(v.number(), v.integer()),
})

export type OriginTrafficAnalysisCollectionOutput = v.InferOutput<
  typeof OriginTrafficAnalysisCollectionOutputSchema
>

export const PrivateAclGroupListOutputSchema = v.object({
  content: v.string(),
  created_at: v.pipe(v.number(), v.integer()),
  description: v.string(),
  list_type: v.picklist(['UNKNOWN', 'ALLOW', 'DENY']),
  name: v.string(),
  origins: v.optional(AclGroupOriginCollectionOutputSchema),
  resource_type: v.picklist([
    'UNKNOWN',
    'CIDR',
    'COUNTRY',
    'CONTINENT',
    'AS',
    'DATACENTER',
    'USERAGENT',
  ]),
  self: v.string(),
  tags: v.array(v.pipe(v.string(), v.regex(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/))),
  ttl: v.optional(v.pipe(v.number(), v.integer())),
  updated_at: v.pipe(v.number(), v.integer()),
})

export type PrivateAclGroupListOutput = v.InferOutput<typeof PrivateAclGroupListOutputSchema>

export const PrivateAclGroupListCollectionOutputSchema = v.object({
  lists: v.array(PrivateAclGroupListOutputSchema),
  self: v.string(),
})

export type PrivateAclGroupListCollectionOutput = v.InferOutput<
  typeof PrivateAclGroupListCollectionOutputSchema
>

export const PrivateAclListCollectionOutputSchema = v.object({
  asns: v.optional(v.array(v.pipe(v.number(), v.integer()))),
  cidrs: v.optional(v.array(v.union([v.string(), v.string()]))),
  continents: v.optional(v.array(v.picklist(['AF', 'AN', 'AS', 'EU', 'NA', 'OC', 'SA']))),
  countries: v.optional(
    v.array(
      v.picklist([
        'AW',
        'AF',
        'AO',
        'AI',
        'AX',
        'AL',
        'AD',
        'AE',
        'AR',
        'AM',
        'AS',
        'AQ',
        'TF',
        'AG',
        'AU',
        'AT',
        'AZ',
        'BI',
        'BE',
        'BJ',
        'BQ',
        'BF',
        'BD',
        'BG',
        'BH',
        'BS',
        'BA',
        'BL',
        'BY',
        'BZ',
        'BM',
        'BO',
        'BR',
        'BB',
        'BN',
        'BT',
        'BV',
        'BW',
        'CF',
        'CA',
        'CC',
        'CH',
        'CL',
        'CN',
        'CI',
        'CM',
        'CD',
        'CG',
        'CK',
        'CO',
        'KM',
        'CV',
        'CR',
        'CU',
        'CW',
        'CX',
        'KY',
        'CY',
        'CZ',
        'DE',
        'DJ',
        'DM',
        'DK',
        'DO',
        'DZ',
        'EC',
        'EG',
        'ER',
        'EH',
        'ES',
        'EE',
        'ET',
        'FI',
        'FJ',
        'FK',
        'FR',
        'FO',
        'FM',
        'GA',
        'GB',
        'GE',
        'GG',
        'GH',
        'GI',
        'GN',
        'GP',
        'GM',
        'GW',
        'GQ',
        'GR',
        'GD',
        'GL',
        'GT',
        'GF',
        'GU',
        'GY',
        'HK',
        'HM',
        'HN',
        'HR',
        'HT',
        'HU',
        'ID',
        'IM',
        'IN',
        'IO',
        'IE',
        'IR',
        'IQ',
        'IS',
        'IL',
        'IT',
        'JM',
        'JE',
        'JO',
        'JP',
        'KZ',
        'KE',
        'KG',
        'KH',
        'KI',
        'KN',
        'KR',
        'KW',
        'LA',
        'LB',
        'LR',
        'LY',
        'LC',
        'LI',
        'LK',
        'LS',
        'LT',
        'LU',
        'LV',
        'MO',
        'MF',
        'MA',
        'MC',
        'MD',
        'MG',
        'MV',
        'MX',
        'MH',
        'MK',
        'ML',
        'MT',
        'MM',
        'ME',
        'MN',
        'MP',
        'MZ',
        'MR',
        'MS',
        'MQ',
        'MU',
        'MW',
        'MY',
        'YT',
        'NA',
        'NC',
        'NE',
        'NF',
        'NG',
        'NI',
        'NU',
        'NL',
        'NO',
        'NP',
        'NR',
        'NZ',
        'OM',
        'PK',
        'PA',
        'PN',
        'PE',
        'PH',
        'PW',
        'PG',
        'PL',
        'PR',
        'KP',
        'PT',
        'PY',
        'PS',
        'PF',
        'QA',
        'RE',
        'RO',
        'RU',
        'RW',
        'SA',
        'SD',
        'SN',
        'SG',
        'GS',
        'SH',
        'SJ',
        'SB',
        'SL',
        'SV',
        'SM',
        'SO',
        'PM',
        'RS',
        'SS',
        'ST',
        'SR',
        'SK',
        'SI',
        'SE',
        'SZ',
        'SX',
        'SC',
        'SY',
        'TC',
        'TD',
        'TG',
        'TH',
        'TJ',
        'TK',
        'TM',
        'TL',
        'TO',
        'TT',
        'TN',
        'TR',
        'TV',
        'TW',
        'TZ',
        'UG',
        'UA',
        'UM',
        'UY',
        'US',
        'UZ',
        'VA',
        'VC',
        'VE',
        'VG',
        'VI',
        'VN',
        'VU',
        'WF',
        'WS',
        'YE',
        'ZA',
        'ZM',
        'ZW',
      ]),
    ),
  ),
  datacenters: v.optional(v.array(v.string())),
  self: v.string(),
  user_agents: v.optional(v.array(v.string())),
})

export type PrivateAclListCollectionOutput = v.InferOutput<
  typeof PrivateAclListCollectionOutputSchema
>

export const PublicAclGroupListOutputSchema = v.object({
  created_at: v.pipe(v.number(), v.integer()),
  description: v.string(),
  list_type: v.picklist(['UNKNOWN', 'ALLOW', 'DENY']),
  name: v.string(),
  origins: v.optional(AclGroupOriginCollectionOutputSchema),
  resource_type: v.picklist([
    'UNKNOWN',
    'CIDR',
    'COUNTRY',
    'CONTINENT',
    'AS',
    'DATACENTER',
    'USERAGENT',
  ]),
  self: v.string(),
  status: v.optional(v.picklist(['INACTIVE', 'ACTIVE', 'EXPIRED'])),
  tags: v.array(v.pipe(v.string(), v.regex(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/))),
  ttl: v.optional(v.pipe(v.number(), v.integer())),
  updated_at: v.pipe(v.number(), v.integer()),
})

export type PublicAclGroupListOutput = v.InferOutput<typeof PublicAclGroupListOutputSchema>

export const PublicAclGroupListCollectionOutputSchema = v.object({
  lists: v.array(PublicAclGroupListOutputSchema),
  self: v.string(),
})

export type PublicAclGroupListCollectionOutput = v.InferOutput<
  typeof PublicAclGroupListCollectionOutputSchema
>

export const V1ModelsSourceSourceOutputSchema = v.object({
  dataset: v.string(),
  description: v.string(),
  maximum_risk: v.picklist(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH']),
  maximum_score: v.pipe(v.number(), v.integer()),
  minimum_risk: v.picklist(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH']),
  minimum_score: v.pipe(v.number(), v.integer()),
  name: v.string(),
  refresh: v.picklist(['1H', '6H', '12H', '1D', '7D', '30D', '90D', '180D', '365D']),
  self: v.string(),
  source: v.string(),
  time_ranges: v.array(v.string()),
  updated_at: v.pipe(v.number(), v.integer()),
  url: v.string(),
})

export type V1ModelsSourceSourceOutput = v.InferOutput<typeof V1ModelsSourceSourceOutputSchema>

export const SourceCollectionOutputSchema = v.object({
  self: v.string(),
  sources: v.array(V1ModelsSourceSourceOutputSchema),
})

export type SourceCollectionOutput = v.InferOutput<typeof SourceCollectionOutputSchema>

export const SourceTimeRangeOutputSchema = v.object({
  items: v.pipe(v.number(), v.integer()),
  lapse: v.picklist(['1H', '6H', '12H', '1D', '7D', '30D', '90D', '180D', '365D']),
  risk: v.picklist(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH']),
  score: v.pipe(v.number(), v.integer()),
  self: v.string(),
  source: v.string(),
  updated_at: v.pipe(v.number(), v.integer()),
})

export type SourceTimeRangeOutput = v.InferOutput<typeof SourceTimeRangeOutputSchema>

export const TokenOutputSchema = v.object({
  created_at: v.pipe(v.number(), v.integer()),
  last_minute_bucket_init_value: v.pipe(v.number(), v.integer()),
  last_minute_bucket_refill_ratio: v.pipe(v.number(), v.integer()),
  last_minute_bucket_refresh: v.pipe(v.number(), v.integer()),
  last_minute_bucket_value: v.pipe(v.number(), v.integer()),
  last_month_bucket_init_value: v.pipe(v.number(), v.integer()),
  last_month_bucket_refresh: v.pipe(v.number(), v.integer()),
  last_month_bucket_value: v.pipe(v.number(), v.integer()),
  region_id: v.string(),
  self: v.string(),
  status: v.picklist(['ENABLED', 'DISABLED']),
  updated_at: v.pipe(v.number(), v.integer()),
})

export type TokenOutput = v.InferOutput<typeof TokenOutputSchema>

export const TypeOutputSchema = v.object({
  code: v.string(),
  description: v.string(),
  type: v.picklist(['INTERACTIVE', 'CRAWLER', 'UNKNOWN']),
})

export type TypeOutput = v.InferOutput<typeof TypeOutputSchema>

export const UAOutputSchema = v.object({
  agent: v.string(),
  classification: v.picklist(['CRAWLER', 'CLIENT', 'UNKNOWN']),
  device: v.string(),
  engine: v.string(),
  family: v.string(),
  frequent: v.picklist(['COMMON', 'RARE', 'VERY_RARE', 'UNKNOWN']),
  latest: v.string(),
  os: v.string(),
  self: v.optional(v.string()),
  string: v.string(),
  type: v.string(),
  vendor: v.string(),
  version: v.string(),
})

export type UAOutput = v.InferOutput<typeof UAOutputSchema>

export const UACollectionOutputSchema = v.object({
  results: v.array(UAOutputSchema),
  self: v.string(),
})

export type UACollectionOutput = v.InferOutput<typeof UACollectionOutputSchema>

export const VendorOutputSchema = v.object({ code: v.string(), description: v.string() })

export type VendorOutput = v.InferOutput<typeof VendorOutputSchema>

export const HTTPBearerSecurityScheme = { scheme: 'bearer', type: 'http' }

export const postV1AllowlistPrivateHandler = defineHandler({
  json: BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePostSchema,
  response: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export const getV1AllowlistPrivateAllHandler = defineHandler({
  response: PrivateAclGroupListCollectionOutputSchema,
})

export const getV1AllowlistPrivateAllResourceTypeHandler = defineHandler({
  param: v.object({
    resource_type: v.picklist(['cidr', 'country', 'continent', 'as', 'datacenter', 'useragent']),
  }),
  response: PrivateAclGroupListCollectionOutputSchema,
})

export const getV1AllowlistPrivateIpAddressHandler = defineHandler({
  param: v.object({
    address: v.union([v.pipe(v.string(), v.ipv4()), v.pipe(v.string(), v.ipv6())]),
  }),
  response: AclListCollectionOutputSchema,
})

export const getV1AllowlistPrivateAllowlistIdHandler = defineHandler({
  param: v.object({
    allowlist_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: PrivateAclGroupListOutputSchema,
})

export const putV1AllowlistPrivateAllowlistIdHandler = defineHandler({
  param: v.object({
    allowlist_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: BodyUpdatePrivateAllowlistOfTheUserV1AllowlistPrivateAllowlistIdPutSchema,
  response: v.any(),
})

export const deleteV1AllowlistPrivateAllowlistIdHandler = defineHandler({
  param: v.object({
    allowlist_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.any(),
})

export const getV1AllowlistPrivateAllowlistIdContentHandler = defineHandler({
  param: v.object({
    allowlist_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: PrivateAclListCollectionOutputSchema,
})

export const putV1AllowlistPrivateAllowlistIdContentHandler = defineHandler({
  param: v.object({
    allowlist_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: BodyUpdatePrivateContentOfTheAllowlistOfTheUserV1AllowlistPrivateAllowlistIdContentPutSchema,
  response: v.any(),
})

export const deleteV1AllowlistPrivateAllowlistIdContentHandler = defineHandler({
  param: v.object({
    allowlist_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.any(),
})

export const putV1AllowlistPrivateAllowlistIdOriginHandler = defineHandler({
  param: v.object({
    allowlist_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: BodyChangeStatusOfTheOriginAllowlistV1AllowlistPrivateAllowlistIdOriginPutSchema,
  response: v.any(),
})

export const getV1AllowlistPublicAllHandler = defineHandler({
  response: PublicAclGroupListCollectionOutputSchema,
})

export const getV1AllowlistPublicAllResourceTypeHandler = defineHandler({
  param: v.object({
    resource_type: v.picklist(['cidr', 'country', 'continent', 'as', 'datacenter', 'useragent']),
  }),
  response: PublicAclGroupListCollectionOutputSchema,
})

export const getV1AllowlistPublicIpAddressHandler = defineHandler({
  param: v.object({
    address: v.union([v.pipe(v.string(), v.ipv4()), v.pipe(v.string(), v.ipv6())]),
  }),
  response: AclListCollectionOutputSchema,
})

export const getV1AllowlistPublicOwnedHandler = defineHandler({
  response: PublicAclGroupListCollectionOutputSchema,
})

export const getV1AllowlistPublicOwnedResourceTypeHandler = defineHandler({
  param: v.object({
    resource_type: v.picklist(['cidr', 'country', 'continent', 'as', 'datacenter', 'useragent']),
  }),
  response: PublicAclGroupListCollectionOutputSchema,
})

export const getV1AllowlistPublicAllowlistIdHandler = defineHandler({
  param: v.object({
    allowlist_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: PublicAclGroupListOutputSchema,
})

export const putV1AllowlistPublicAllowlistIdHandler = defineHandler({
  param: v.object({
    allowlist_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPutSchema,
  response: v.any(),
})

export const deleteV1AllowlistPublicAllowlistIdHandler = defineHandler({
  param: v.object({
    allowlist_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.any(),
})

export const putV1AllowlistPublicAllowlistIdOriginHandler = defineHandler({
  param: v.object({
    allowlist_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: BodyChangeStatusOfTheOriginAllowlistV1AllowlistPublicAllowlistIdOriginPutSchema,
  response: v.any(),
})

export const getV1AsnIpIpAddressHandler = defineHandler({
  param: v.object({ ip_address: v.string() }),
  response: AutonomousSystemPrefixOutputSchema,
})

export const postV1AsnPrefixHandler = defineHandler({
  json: BodyQueryAsnPrefixInformationV1AsnPrefixPostSchema,
  response: AutonomousSystemPrefixOutputSchema,
})

export const getV1AsnRegistryAllHandler = defineHandler({
  response: v.array(AutonomousSystemRegistryOutputSchema),
})

export const getV1AsnRegistryCodeHandler = defineHandler({
  param: v.object({ code: v.picklist(['iana', 'arin', 'ripencc', 'afrinic', 'apnic', 'lacnic']) }),
  response: AutonomousSystemRegistryOutputSchema,
})

export const getV1AsnStatusAllHandler = defineHandler({
  response: v.array(AutonomousSystemStatusOutputSchema),
})

export const getV1AsnStatusCodeHandler = defineHandler({
  param: v.object({ code: v.picklist(['assigned', 'reserved', 'available', 'allocated']) }),
  response: AutonomousSystemStatusOutputSchema,
})

export const getV1AsnNumberHandler = defineHandler({
  param: v.object({
    number: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: AutonomousSystemOutputSchema,
})

export const getV1AsnNumberPrefixesHandler = defineHandler({
  param: v.object({
    number: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: AutonomousSystemPrefixesOutputSchema,
})

export const postV1AssessIpHandler = defineHandler({
  json: v.pipe(
    v.array(v.string()),
    v.minLength(1),
    v.maxLength(500),
    v.check((input) => new Set(input).size === input.length),
  ),
  response: IPAssessmentCollectionOutputSchema,
})

export const postV1AssessIpCsvHandler = defineHandler({
  query: v.object({
    strict_parse: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'When `true`, if any IP address entry in the file is malformed, the assessment is canceled. If `false`, the malformed IP addresses are ignored. Default is `false`.',
      ),
    ),
  }),
  form: BodyAssessIpSetCsvV1AssessIpCsvPostSchema,
  response: IPAssessmentCollectionOutputSchema,
})

export const getV1AssessIpIpAddressHandler = defineHandler({
  param: v.object({ ip_address: v.string() }),
  response: IPAssessmentOutputSchema,
})

export const getV1DatacenterIpIpAddressHandler = defineHandler({
  param: v.object({ ip_address: v.string() }),
  response: DatacenterPrefixOutputSchema,
})

export const postV1DatacenterPrefixHandler = defineHandler({
  json: BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPostSchema,
  response: DatacenterPrefixOutputSchema,
})

export const getV1DatacenterDatacenterIdHandler = defineHandler({
  param: v.object({ datacenter_id: v.pipe(v.string(), v.regex(/^[A-Z0-9_]+/)) }),
  response: DatacenterOutputSchema,
})

export const getV1DatacenterDatacenterIdPrefixesHandler = defineHandler({
  param: v.object({ datacenter_id: v.string() }),
  response: DatacenterPrefixesOutputSchema,
})

export const getV1DatasetIpHandler = defineHandler({ response: DatasetTypeCollectionOutputSchema })

export const getV1DatasetIpNameHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.regex(/^([A-Z0-9\_]+)$/)) }),
  response: DatasetTypeOutputSchema,
})

export const postV1DenylistPrivateHandler = defineHandler({
  json: BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePostSchema,
  response: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export const getV1DenylistPrivateAllHandler = defineHandler({
  response: PrivateAclGroupListCollectionOutputSchema,
})

export const getV1DenylistPrivateAllResourceTypeHandler = defineHandler({
  param: v.object({
    resource_type: v.picklist(['cidr', 'country', 'continent', 'as', 'datacenter', 'useragent']),
  }),
  response: PrivateAclGroupListCollectionOutputSchema,
})

export const getV1DenylistPrivateIpAddressHandler = defineHandler({
  param: v.object({
    address: v.union([v.pipe(v.string(), v.ipv4()), v.pipe(v.string(), v.ipv6())]),
  }),
  response: AclListCollectionOutputSchema,
})

export const getV1DenylistPrivateDenylistIdHandler = defineHandler({
  param: v.object({
    denylist_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: PrivateAclGroupListOutputSchema,
})

export const putV1DenylistPrivateDenylistIdHandler = defineHandler({
  param: v.object({
    denylist_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: BodyUpdatePrivateDenylistOfTheUserV1DenylistPrivateDenylistIdPutSchema,
  response: v.any(),
})

export const deleteV1DenylistPrivateDenylistIdHandler = defineHandler({
  param: v.object({
    denylist_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.any(),
})

export const getV1DenylistPrivateDenylistIdContentHandler = defineHandler({
  param: v.object({
    denylist_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: PrivateAclListCollectionOutputSchema,
})

export const putV1DenylistPrivateDenylistIdContentHandler = defineHandler({
  param: v.object({
    denylist_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: BodyUpdatePrivateContentOfTheDenylistOfTheUserV1DenylistPrivateDenylistIdContentPutSchema,
  response: v.any(),
})

export const deleteV1DenylistPrivateDenylistIdContentHandler = defineHandler({
  param: v.object({
    denylist_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.any(),
})

export const putV1DenylistPrivateDenylistIdOriginHandler = defineHandler({
  param: v.object({
    denylist_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: BodyChangeStatusOfTheOriginDenylistV1DenylistPrivateDenylistIdOriginPutSchema,
  response: v.any(),
})

export const getV1DenylistPublicAllHandler = defineHandler({
  response: PublicAclGroupListCollectionOutputSchema,
})

export const getV1DenylistPublicAllResourceTypeHandler = defineHandler({
  param: v.object({
    resource_type: v.picklist(['cidr', 'country', 'continent', 'as', 'datacenter', 'useragent']),
  }),
  response: PublicAclGroupListCollectionOutputSchema,
})

export const getV1DenylistPublicIpAddressHandler = defineHandler({
  param: v.object({
    address: v.union([v.pipe(v.string(), v.ipv4()), v.pipe(v.string(), v.ipv6())]),
  }),
  response: AclListCollectionOutputSchema,
})

export const getV1DenylistPublicOwnedHandler = defineHandler({
  response: PublicAclGroupListCollectionOutputSchema,
})

export const getV1DenylistPublicOwnedResourceTypeHandler = defineHandler({
  param: v.object({
    resource_type: v.picklist(['cidr', 'country', 'continent', 'as', 'datacenter', 'useragent']),
  }),
  response: PublicAclGroupListCollectionOutputSchema,
})

export const getV1DenylistPublicDenylistIdHandler = defineHandler({
  param: v.object({
    denylist_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: PublicAclGroupListOutputSchema,
})

export const putV1DenylistPublicDenylistIdHandler = defineHandler({
  param: v.object({
    denylist_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: BodyChangeStatusOfTheDenylistV1DenylistPublicDenylistIdPutSchema,
  response: v.any(),
})

export const deleteV1DenylistPublicDenylistIdHandler = defineHandler({
  param: v.object({
    denylist_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.any(),
})

export const putV1DenylistPublicDenylistIdOriginHandler = defineHandler({
  param: v.object({
    denylist_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: BodyChangeStatusOfTheOriginDenylistV1DenylistPublicDenylistIdOriginPutSchema,
  response: v.any(),
})

export const getV1DenylistReportedIpHandler = defineHandler({
  query: v.object({
    dataset: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^([A-Z0-9\_]+)$/)),
        v.description(
          'The dataset list type to filter for. Must be uppercase, numbers and underscore',
        ),
      ),
    ),
    reported_before: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'Restricts the result displaying only the IP addresses reported before `reported_before`. It must be a UNIX timestamp in seconds.',
        ),
      ),
    ),
    reported_after: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'Restricts the result displaying only the IP addresses reported after `reported_after`. It must be a UNIX timestamp in seconds.',
        ),
      ),
    ),
    expires_before: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'Restricts the result displaying only the IP addresses that will expire before `expires_before`. It must be a UNIX timestamp in seconds greater than the current UNIX timestamp.',
        ),
      ),
    ),
    expires_after: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'Restricts the result displaying only the IP addresses that will expire after `expires_after`. It must be a UNIX timestamp in seconds greater than the current UNIX timestamp.',
        ),
      ),
    ),
    greater_than: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'Restricts the result displaying only the IP addresses reported more times than `greater_than`. It must be an integer greater than 0.',
        ),
      ),
    ),
    less_than: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'Restricts the result displaying only the IP addresses reported less times than `less_than`. It must be an integer greater than 1.',
        ),
      ),
    ),
    ip_protocol_version: v.pipe(
      v.optional(v.picklist(['ALL', 'IPV4', 'IPV6']), 'ALL'),
      v.description(
        'Restrict the result displaying the IP protocol version requested (IPV4 or IPV6) or both (ALL). Some output formats MUST filter by IP protocol version first.',
      ),
    ),
    output_format: v.pipe(
      v.optional(v.picklist(['JSON', 'CSV', 'AWS-WAF']), 'JSON'),
      v.description('The output format of the datasets.'),
    ),
  }),
  response: IPListCollectionOutputSchema,
})

export const deleteV1DenylistReportedIpAllHandler = defineHandler({ response: v.any() })

export const getV1DenylistReportedIpIpAddressHandler = defineHandler({
  param: v.object({ ip_address: v.string() }),
  response: IPListOutputSchema,
})

export const deleteV1DenylistReportedIpIpAddressHandler = defineHandler({
  param: v.object({ ip_address: v.string() }),
  response: v.any(),
})

export const postV1GeoHandler = defineHandler({
  json: v.pipe(
    v.array(v.string()),
    v.minLength(1),
    v.maxLength(500),
    v.check((input) => new Set(input).size === input.length),
  ),
  response: GeoIPCollectionOutputSchema,
})

export const postV1GeoCsvHandler = defineHandler({
  query: v.object({
    strict_parse: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'When `true`, if any IP address entry in the file is malformed, the assessment is canceled. If `false`, the malformed IP addresses are ignored. Default is `false`.',
      ),
    ),
  }),
  form: BodyAssessIpSetCsvV1GeoCsvPostSchema,
  response: GeoIPCollectionOutputSchema,
})

export const getV1GeoIpAddressHandler = defineHandler({
  param: v.object({ ip_address: v.string() }),
  response: GeoIPOutputSchema,
})

export const getV1LogIpIdLogchangeIdHandler = defineHandler({
  param: v.object({
    logchange_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: IPLogOutputSchema,
})

export const getV1LogIpIpAddressHandler = defineHandler({
  param: v.object({
    ip_address: v.pipe(v.string(), v.description('The IPv4 or IPv6 address to asses the risk')),
  }),
  query: v.partial(
    v.object({
      dataset: v.pipe(
        v.pipe(v.string(), v.regex(/^([A-Z0-9\_]+)$/)),
        v.description('The name of the dataset to restrict the query'),
      ),
      logged_after: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after this value.',
        ),
      ),
    }),
  ),
  response: IPLogCollectionOutputSchema,
})

export const getV1OriginHandler = defineHandler({
  query: v.object({ query: v.pipe(v.string(), v.description('The origin site to query')) }),
  response: OriginOutputSchema,
})

export const putV1OriginHandler = defineHandler({
  json: BodyUpdateConfigurationOriginV1OriginPutSchema,
  response: v.object({}),
})

export const getV1OriginAddressesHandler = defineHandler({
  query: v.object({
    query: v.pipe(v.string(), v.description('The origin site to query')),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.description('The page to be returned'),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '20',
      ),
      v.description('The number of items per page'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: OriginAddressStatusCollectionOutputSchema,
})

export const getV1OriginAllHandler = defineHandler({ response: OriginCollectionOutputSchema })

export const getV1OriginClientAnalysisHandler = defineHandler({
  query: v.object({
    query: v.pipe(v.string(), v.description('The origin site to query')),
    interval: v.pipe(
      v.literal('HOURLY'),
      v.description('The data inteval to aggregate the result dataset'),
    ),
    from_timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description(
        'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after or equal to this value.',
      ),
    ),
    to_timestamp: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged before this value.',
        ),
      ),
    ),
  }),
  response: OriginClientAnalysisCollectionOutputSchema,
})

export const getV1OriginCookiesHandler = defineHandler({
  query: v.object({
    query: v.pipe(v.string(), v.description('The origin site to query')),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.description('The page to be returned'),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '20',
      ),
      v.description('The number of items per page'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: OriginCookieIdStatusCollectionOutputSchema,
})

export const getV1OriginScriptsHandler = defineHandler({
  query: v.object({ query: v.pipe(v.string(), v.description('The origin site to query')) }),
  response: OriginScriptsOutputSchema,
})

export const postV1OriginStatusHandler = defineHandler({
  query: v.object({ query: v.pipe(v.string(), v.description('The origin site to query')) }),
  json: BodyQueryOriginStatusV1OriginStatusPostSchema,
  response: OriginStatusOutputSchema,
})

export const getV1OriginStatusDetailStatusIdHandler = defineHandler({
  param: v.object({
    status_id: v.pipe(
      v.picklist(['pass', 'block', 'challenge', 'bypass', 'ignore']),
      v.description('The status id to query the details'),
    ),
  }),
  response: OriginStatusDetailsOutputSchema,
})

export const getV1OriginStatusDetailsHandler = defineHandler({
  response: OriginStatusDetailsCollectionOutputSchema,
})

export const getV1OriginTrafficAnalysisHandler = defineHandler({
  query: v.object({
    query: v.pipe(v.string(), v.description('The origin site to query')),
    interval: v.pipe(
      v.literal('HOURLY'),
      v.description('The data inteval to aggregate the result dataset'),
    ),
    from_timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description(
        'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after or equal to this value.',
      ),
    ),
    to_timestamp: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged before this value.',
        ),
      ),
    ),
  }),
  response: OriginTrafficAnalysisCollectionOutputSchema,
})

export const postV1OriginTokenHandler = defineHandler({
  json: BodyQueryOriginTokenInfoV1OriginTokenPostSchema,
  response: OriginTokenOutputSchema,
})

export const deleteV1OriginTokenHandler = defineHandler({
  json: BodyDeleteTokenV1OriginTokenDeleteSchema,
  response: v.any(),
})

export const getV1OriginTokenAllHandler = defineHandler({
  response: OriginTokenCollectionOutputSchema,
})

export const putV1OriginTokenDisableHandler = defineHandler({
  json: BodyDisableOriginTokenV1OriginTokenDisablePutSchema,
  response: v.any(),
})

export const putV1OriginTokenEnableHandler = defineHandler({
  json: BodyEnableOriginTokenV1OriginTokenEnablePutSchema,
  response: v.any(),
})

export const postV1OriginTokenNewHandler = defineHandler({
  json: OriginTokenInputSchema,
  response: OriginTokenOutputSchema,
})

export const getV1SourceIpHandler = defineHandler({ response: SourceCollectionOutputSchema })

export const getV1SourceIpSourceHandler = defineHandler({
  param: v.object({ source: v.pipe(v.string(), v.regex(/^([A-Z0-9\_]+)$/)) }),
  response: V1ModelsSourceSourceOutputSchema,
})

export const getV1SourceIpSourceRangeTimeRangeHandler = defineHandler({
  param: v.object({
    source: v.pipe(v.string(), v.regex(/^([A-Z0-9\_]+)$/)),
    time_range: v.picklist(['1H', '6H', '12H', '1D', '7D', '30D', '90D', '180D', '365D']),
  }),
  response: SourceTimeRangeOutputSchema,
})

export const getV1TokenHandler = defineHandler({ response: TokenOutputSchema })

export const getV1TokenActivityHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.description('The page to be returned'),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '20',
      ),
      v.description('The number of items per page'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: ActivityCollectionOutputSchema,
})

export const postV1UaHandler = defineHandler({
  json: v.pipe(
    v.array(v.string()),
    v.minLength(1),
    v.maxLength(100),
    v.check((input) => new Set(input).size === input.length),
  ),
  response: UACollectionOutputSchema,
})

export const postV1UaCsvHandler = defineHandler({
  form: BodyParseUserAgentsCsvV1UaCsvPostSchema,
  response: UACollectionOutputSchema,
})

export const getV1UaDeviceCodeHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.regex(/^[A-Z0-9_]+/)) }),
  response: DeviceOutputSchema,
})

export const getV1UaFamilyCodeHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.regex(/^[A-Z0-9_]+/)) }),
  response: FamilyOutputSchema,
})

export const getV1UaOsCodeHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.regex(/^[A-Z0-9_]+/)) }),
  response: OSOutputSchema,
})

export const getV1UaTypeCodeHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.regex(/^[A-Z0-9_]+/)) }),
  response: TypeOutputSchema,
})

export const getV1UaVendorCodeHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.regex(/^[A-Z0-9_]+/)) }),
  response: VendorOutputSchema,
})

export const getV1UaUserAgentUrlencodedHandler = defineHandler({
  param: v.object({ user_agent_urlencoded: v.string() }),
  response: UAOutputSchema,
})
