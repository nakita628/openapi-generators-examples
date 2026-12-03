import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AclGroupOriginOutputSchema = z.object({
  created_at: z.int(),
  origin: z.string(),
  self: z.string(),
  status: z.enum(['INACTIVE', 'ACTIVE', 'EXPIRED']),
  updated_at: z.int(),
})

export type AclGroupOriginOutput = z.infer<typeof AclGroupOriginOutputSchema>

export const AclGroupOriginCollectionOutputSchema = z.object({
  lists: z.array(AclGroupOriginOutputSchema),
  self: z.string(),
})

export type AclGroupOriginCollectionOutput = z.infer<typeof AclGroupOriginCollectionOutputSchema>

export const AclListCollectionOutputSchema = z.object({
  asns: z.array(z.string()).default([]).exactOptional(),
  cidrs: z.array(z.string()).default([]).exactOptional(),
  continents: z.array(z.string()).default([]).exactOptional(),
  countries: z.array(z.string()).default([]).exactOptional(),
  datacenters: z.array(z.string()).default([]).exactOptional(),
  reported: z.array(z.string()).exactOptional(),
  self: z.string(),
})

export type AclListCollectionOutput = z.infer<typeof AclListCollectionOutputSchema>

export const V1ModelsTokenSourceOutputSchema = z.object({
  address: z.string(),
  body: z.string(),
  method: z.string(),
  status_code: z.int(),
  ua_string: z.string(),
  uri: z.string(),
})

export type V1ModelsTokenSourceOutput = z.infer<typeof V1ModelsTokenSourceOutputSchema>

export const ActivityOutputSchema = z.object({
  created_at: z.int(),
  data: z.object({}),
  description: z.string(),
  event: z.string(),
  self: z.string(),
  source: V1ModelsTokenSourceOutputSchema,
})

export type ActivityOutput = z.infer<typeof ActivityOutputSchema>

export const ActivityCollectionOutputSchema = z.object({
  activities: z.array(ActivityOutputSchema),
  page: z.int(),
  page_size: z.int(),
  self: z.string(),
})

export type ActivityCollectionOutput = z.infer<typeof ActivityCollectionOutputSchema>

export const AutonomousSystemOutputSchema = z.object({
  country_code: z.enum([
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
  description: z.string().exactOptional(),
  name: z.string(),
  prefixes: z.string(),
  registry: z.string(),
  registry_date: z
    .string()
    .regex(/^(\d{4})(\d{2})(\d{2})$/)
    .exactOptional(),
  risk: z.enum(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH']).exactOptional(),
  score: z.int().exactOptional(),
  self: z.string().exactOptional(),
  status: z.string(),
})

export type AutonomousSystemOutput = z.infer<typeof AutonomousSystemOutputSchema>

export const AutonomousSystemPrefixOutputSchema = z
  .object({
    asn: z.string().exactOptional(),
    description: z.string(),
    mantainer: z.string(),
    object_type: z.string(),
    registry_date: z
      .string()
      .regex(/^(\d{4})(\d{2})(\d{2})$/)
      .exactOptional(),
    registry_status: z.string().exactOptional(),
    risk: z.enum(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH']).exactOptional(),
    score: z.int().exactOptional(),
    self: z.string().exactOptional(),
  })
  .meta({
    description: 'AutonomousSystemPrefixResponse class to return the information to the user',
  })

export type AutonomousSystemPrefixOutput = z.infer<typeof AutonomousSystemPrefixOutputSchema>

export const AutonomousSystemPrefixesOutputSchema = z.object({
  asn: z.string().exactOptional(),
  prefixes_v4: z.array(AutonomousSystemPrefixOutputSchema),
  prefixes_v6: z.array(AutonomousSystemPrefixOutputSchema),
  self: z.string(),
})

export type AutonomousSystemPrefixesOutput = z.infer<typeof AutonomousSystemPrefixesOutputSchema>

export const AutonomousSystemRegistryOutputSchema = z
  .object({ code: z.string(), name: z.string(), self: z.string() })
  .meta({ description: 'The Registry information' })

export type AutonomousSystemRegistryOutput = z.infer<typeof AutonomousSystemRegistryOutputSchema>

export const AutonomousSystemStatusOutputSchema = z
  .object({ code: z.string(), name: z.string(), self: z.string() })
  .meta({ description: 'The Status information' })

export type AutonomousSystemStatusOutput = z.infer<typeof AutonomousSystemStatusOutputSchema>

export const BodyAssessIpSetCsvV1AssessIpCsvPostSchema = z.object({
  csv_file: z.file().meta({ description: 'The CSV file with the IP addresses' }),
})

export type BodyAssessIpSetCsvV1AssessIpCsvPost = z.infer<
  typeof BodyAssessIpSetCsvV1AssessIpCsvPostSchema
>

export const BodyAssessIpSetCsvV1GeoCsvPostSchema = z.object({
  csv_file: z.file().meta({ description: 'The CSV file with the IP addresses' }),
})

export type BodyAssessIpSetCsvV1GeoCsvPost = z.infer<typeof BodyAssessIpSetCsvV1GeoCsvPostSchema>

export const BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPutSchema = z.object({
  status: z
    .enum(['ACTIVE', 'INACTIVE'])
    .meta({ description: 'The status of the list. ACTIVE or INACTIVE' }),
})

export type BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPut = z.infer<
  typeof BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPutSchema
>

export const BodyChangeStatusOfTheDenylistV1DenylistPublicDenylistIdPutSchema = z.object({
  status: z
    .enum(['ACTIVE', 'INACTIVE'])
    .meta({ description: 'The status of the list. ACTIVE or INACTIVE' }),
})

export type BodyChangeStatusOfTheDenylistV1DenylistPublicDenylistIdPut = z.infer<
  typeof BodyChangeStatusOfTheDenylistV1DenylistPublicDenylistIdPutSchema
>

export const BodyChangeStatusOfTheOriginAllowlistV1AllowlistPrivateAllowlistIdOriginPutSchema =
  z.object({
    origin: z
      .url()
      .min(1)
      .max(2083)
      .meta({ description: 'The protocol and domain of the origin to change the status' }),
    status: z
      .enum(['ACTIVE', 'INACTIVE', 'DELETED'])
      .meta({ description: 'The status of the list. ACTIVE, INACTIVE, DELETED' }),
  })

export type BodyChangeStatusOfTheOriginAllowlistV1AllowlistPrivateAllowlistIdOriginPut = z.infer<
  typeof BodyChangeStatusOfTheOriginAllowlistV1AllowlistPrivateAllowlistIdOriginPutSchema
>

export const BodyChangeStatusOfTheOriginAllowlistV1AllowlistPublicAllowlistIdOriginPutSchema =
  z.object({
    origin: z
      .url()
      .min(1)
      .max(2083)
      .meta({ description: 'The protocol and domain of the origin to change the status' }),
    status: z
      .enum(['ACTIVE', 'INACTIVE', 'DELETED'])
      .meta({ description: 'The status of the list. ACTIVE, INACTIVE, DELETED' }),
  })

export type BodyChangeStatusOfTheOriginAllowlistV1AllowlistPublicAllowlistIdOriginPut = z.infer<
  typeof BodyChangeStatusOfTheOriginAllowlistV1AllowlistPublicAllowlistIdOriginPutSchema
>

export const BodyChangeStatusOfTheOriginDenylistV1DenylistPrivateDenylistIdOriginPutSchema =
  z.object({
    origin: z
      .url()
      .min(1)
      .max(2083)
      .meta({ description: 'The protocol and domain of the origin to change the status' }),
    status: z
      .enum(['ACTIVE', 'INACTIVE', 'DELETED'])
      .meta({ description: 'The status of the list. ACTIVE, INACTIVE, DELETED' }),
  })

export type BodyChangeStatusOfTheOriginDenylistV1DenylistPrivateDenylistIdOriginPut = z.infer<
  typeof BodyChangeStatusOfTheOriginDenylistV1DenylistPrivateDenylistIdOriginPutSchema
>

export const BodyChangeStatusOfTheOriginDenylistV1DenylistPublicDenylistIdOriginPutSchema =
  z.object({
    origin: z
      .url()
      .min(1)
      .max(2083)
      .meta({ description: 'The protocol and domain of the origin to change the status' }),
    status: z
      .enum(['ACTIVE', 'INACTIVE', 'DELETED'])
      .meta({ description: 'The status of the list. ACTIVE, INACTIVE, DELETED' }),
  })

export type BodyChangeStatusOfTheOriginDenylistV1DenylistPublicDenylistIdOriginPut = z.infer<
  typeof BodyChangeStatusOfTheOriginDenylistV1DenylistPublicDenylistIdOriginPutSchema
>

export const PrivateAclGroupListInputSchema = z.object({
  description: z.string(),
  name: z.string(),
  resource_type: z.enum([
    'UNKNOWN',
    'CIDR',
    'COUNTRY',
    'CONTINENT',
    'AS',
    'DATACENTER',
    'USERAGENT',
  ]),
  tags: z.array(z.string().regex(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/)),
  ttl: z.int().exactOptional(),
})

export type PrivateAclGroupListInput = z.infer<typeof PrivateAclGroupListInputSchema>

export const BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePostSchema = z.object({
  payload: PrivateAclGroupListInputSchema.meta({
    description: 'The information needed to create a new allowlist',
  }),
})

export type BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePost = z.infer<
  typeof BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePostSchema
>

export const BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePostSchema = z.object({
  payload: PrivateAclGroupListInputSchema.meta({
    description: 'The information needed to create a new denylist',
  }),
})

export type BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePost = z.infer<
  typeof BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePostSchema
>

export const BodyDeleteTokenV1OriginTokenDeleteSchema = z.object({ origin_token_id: z.string() })

export type BodyDeleteTokenV1OriginTokenDelete = z.infer<
  typeof BodyDeleteTokenV1OriginTokenDeleteSchema
>

export const BodyDisableOriginTokenV1OriginTokenDisablePutSchema = z.object({
  origin_token_id: z.string(),
})

export type BodyDisableOriginTokenV1OriginTokenDisablePut = z.infer<
  typeof BodyDisableOriginTokenV1OriginTokenDisablePutSchema
>

export const BodyEnableOriginTokenV1OriginTokenEnablePutSchema = z.object({
  origin_token_id: z.string(),
})

export type BodyEnableOriginTokenV1OriginTokenEnablePut = z.infer<
  typeof BodyEnableOriginTokenV1OriginTokenEnablePutSchema
>

export const BodyParseUserAgentsCsvV1UaCsvPostSchema = z.object({
  csv_file: z.file().meta({ description: 'The CSV file with the User Agents to parse' }),
})

export type BodyParseUserAgentsCsvV1UaCsvPost = z.infer<
  typeof BodyParseUserAgentsCsvV1UaCsvPostSchema
>

export const BodyQueryAsnPrefixInformationV1AsnPrefixPostSchema = z.object({ prefix: z.string() })

export type BodyQueryAsnPrefixInformationV1AsnPrefixPost = z.infer<
  typeof BodyQueryAsnPrefixInformationV1AsnPrefixPostSchema
>

export const BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPostSchema = z.object({
  prefix: z.string(),
})

export type BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPost = z.infer<
  typeof BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPostSchema
>

export const BodyQueryOriginStatusV1OriginStatusPostSchema = z.object({
  address: z
    .union([z.ipv4(), z.ipv6()])
    .meta({ description: 'The IP address to query the status' })
    .exactOptional(),
  cookie_id: z.uuid().meta({ description: 'The cookie id to query the status' }).exactOptional(),
})

export type BodyQueryOriginStatusV1OriginStatusPost = z.infer<
  typeof BodyQueryOriginStatusV1OriginStatusPostSchema
>

export const BodyQueryOriginTokenInfoV1OriginTokenPostSchema = z.object({
  origin_token_id: z.string(),
})

export type BodyQueryOriginTokenInfoV1OriginTokenPost = z.infer<
  typeof BodyQueryOriginTokenInfoV1OriginTokenPostSchema
>

export const BodyUpdateConfigurationOriginV1OriginPutSchema = z.object({
  config: z
    .object({})
    .meta({ description: 'The configuration information to store in the origin.' })
    .exactOptional(),
  origin: z.string().meta({ description: 'The origin site to modify the configruation' }),
})

export type BodyUpdateConfigurationOriginV1OriginPut = z.infer<
  typeof BodyUpdateConfigurationOriginV1OriginPutSchema
>

export const BodyUpdatePrivateAllowlistOfTheUserV1AllowlistPrivateAllowlistIdPutSchema = z.object({
  description: z
    .string()
    .meta({ description: 'The human readable full description of the list' })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the list' }).exactOptional(),
  tags: z
    .array(z.string().regex(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/))
    .meta({ description: 'The list of tags to associate with the list' })
    .exactOptional(),
  ttl: z
    .int()
    .meta({ description: 'Optional. The Time To Live (TTL) of a resource in the list in seconds.' })
    .exactOptional(),
})

export type BodyUpdatePrivateAllowlistOfTheUserV1AllowlistPrivateAllowlistIdPut = z.infer<
  typeof BodyUpdatePrivateAllowlistOfTheUserV1AllowlistPrivateAllowlistIdPutSchema
>

export const BodyUpdatePrivateContentOfTheAllowlistOfTheUserV1AllowlistPrivateAllowlistIdContentPutSchema =
  z.object({
    append: z
      .array(z.string())
      .meta({ description: 'The name of the resources to append to the allowlist' })
      .exactOptional(),
    remove: z
      .array(z.string())
      .meta({ description: 'The name of the resources to remove from the allowlist' })
      .exactOptional(),
  })

export type BodyUpdatePrivateContentOfTheAllowlistOfTheUserV1AllowlistPrivateAllowlistIdContentPut =
  z.infer<
    typeof BodyUpdatePrivateContentOfTheAllowlistOfTheUserV1AllowlistPrivateAllowlistIdContentPutSchema
  >

export const BodyUpdatePrivateContentOfTheDenylistOfTheUserV1DenylistPrivateDenylistIdContentPutSchema =
  z.object({
    append: z
      .array(z.string())
      .meta({ description: 'The name of the resources to append to the denylist' })
      .exactOptional(),
    remove: z
      .array(z.string())
      .meta({ description: 'The name of the resources to remove from the denylist' })
      .exactOptional(),
  })

export type BodyUpdatePrivateContentOfTheDenylistOfTheUserV1DenylistPrivateDenylistIdContentPut =
  z.infer<
    typeof BodyUpdatePrivateContentOfTheDenylistOfTheUserV1DenylistPrivateDenylistIdContentPutSchema
  >

export const BodyUpdatePrivateDenylistOfTheUserV1DenylistPrivateDenylistIdPutSchema = z.object({
  description: z
    .string()
    .meta({ description: 'The human readable full description of the list' })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the list' }).exactOptional(),
  tags: z
    .array(z.string().regex(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/))
    .meta({ description: 'The list of tags to associate with the list' })
    .exactOptional(),
  ttl: z
    .int()
    .meta({ description: 'Optional. The Time To Live (TTL) of a resource in the list in seconds.' })
    .exactOptional(),
})

export type BodyUpdatePrivateDenylistOfTheUserV1DenylistPrivateDenylistIdPut = z.infer<
  typeof BodyUpdatePrivateDenylistOfTheUserV1DenylistPrivateDenylistIdPutSchema
>

export const DatacenterOutputSchema = z.object({
  asn: z.string(),
  description: z.string().exactOptional(),
  name: z.string(),
  prefixes: z.string(),
  risk: z.enum(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH']).exactOptional(),
  score: z.int().exactOptional(),
  self: z.string(),
  source: z.string(),
  status: z.enum(['disabled', 'enabled']).default('enabled').exactOptional(),
})

export type DatacenterOutput = z.infer<typeof DatacenterOutputSchema>

export const DatacenterPrefixOutputSchema = z.object({
  datacenter: z.string(),
  ip_abuse_total: z.int().default(0).exactOptional(),
  max_score: z.int().default(0).exactOptional(),
  min_score: z.int().default(0).exactOptional(),
  risk: z.enum(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH']).exactOptional(),
  score: z.int().exactOptional(),
  self: z.string().exactOptional(),
})

export type DatacenterPrefixOutput = z.infer<typeof DatacenterPrefixOutputSchema>

export const DatacenterPrefixesOutputSchema = z.object({
  prefixes_v4: z.array(DatacenterPrefixOutputSchema),
  prefixes_v6: z.array(DatacenterPrefixOutputSchema),
  self: z.string(),
})

export type DatacenterPrefixesOutput = z.infer<typeof DatacenterPrefixesOutputSchema>

export const DatasetTypeOutputSchema = z
  .object({
    description: z.string(),
    items: z.int(),
    name: z.string(),
    self: z.string(),
    status: z.enum(['ENABLED', 'DISABLED']),
    type: z.enum(['ip', 'domain']),
  })
  .meta({ description: 'The Status information' })

export type DatasetTypeOutput = z.infer<typeof DatasetTypeOutputSchema>

export const DatasetTypeCollectionOutputSchema = z.object({
  self: z.string(),
  types: z.array(DatasetTypeOutputSchema),
})

export type DatasetTypeCollectionOutput = z.infer<typeof DatasetTypeCollectionOutputSchema>

export const DeviceOutputSchema = z.object({ code: z.string(), description: z.string() })

export type DeviceOutput = z.infer<typeof DeviceOutputSchema>

export const FamilyOutputSchema = z.object({ code: z.string(), description: z.string() })

export type FamilyOutput = z.infer<typeof FamilyOutputSchema>

export const GeoIPOutputSchema = z.object({
  accuracy_radius: z.number(),
  asn_country_iso_code: z.string(),
  city_geoname_code: z.int(),
  city_name: z.string(),
  continent_code: z.string(),
  country_iso_code: z.string(),
  hostnames: z.array(z.string()),
  latitude: z.number(),
  longitude: z.number(),
  postal_code: z.string(),
  region_geoname_code: z.int(),
  region_name: z.string(),
  self: z.string().exactOptional(),
  time_zone: z.string(),
})

export type GeoIPOutput = z.infer<typeof GeoIPOutputSchema>

export const GeoIPCollectionOutputSchema = z.object({
  results: z.array(GeoIPOutputSchema),
  self: z.string(),
})

export type GeoIPCollectionOutput = z.infer<typeof GeoIPCollectionOutputSchema>

export const ValidationErrorSchema = z.object({
  loc: z.array(z.union([z.string(), z.int()])),
  msg: z.string(),
  type: z.string(),
})

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = z.object({
  detail: z.array(ValidationErrorSchema).exactOptional(),
})

export type HTTPValidationError = z.infer<typeof HTTPValidationErrorSchema>

export const IPAssessmentOutputSchema = z.object({
  allowlisted: z.string(),
  asn: z.string(),
  asn_prefix: z.string(),
  datacenter: z.string(),
  datacenter_prefix: z.string(),
  datasets: z.array(z.string()),
  denylisted: z.string(),
  first_appearance: z.array(z.string()),
  last_appearance: z.array(z.string()),
  reason: z.string(),
  risk: z.enum(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH']),
  score: z.int().exactOptional(),
  self: z.string().exactOptional(),
  sources: z.array(z.string()),
})

export type IPAssessmentOutput = z.infer<typeof IPAssessmentOutputSchema>

export const IPAssessmentCollectionOutputSchema = z.object({
  results: z.array(IPAssessmentOutputSchema),
  self: z.string(),
})

export type IPAssessmentCollectionOutput = z.infer<typeof IPAssessmentCollectionOutputSchema>

export const IPListOutputSchema = z.object({
  dataset: z.string(),
  expiry: z.int(),
  last_report: z.int(),
  protocol: z.enum(['ALL', 'IPV4', 'IPV6']),
  self: z.string(),
  tags: z.array(z.string().regex(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/)).exactOptional(),
  total_reports: z.int(),
})

export type IPListOutput = z.infer<typeof IPListOutputSchema>

export const IPListCollectionOutputSchema = z.object({
  addresses: z.array(IPListOutputSchema),
  self: z.string(),
})

export type IPListCollectionOutput = z.infer<typeof IPListCollectionOutputSchema>

export const IPLogOutputSchema = z
  .looseObject({
    action: z.enum(['ADD', 'DELETE']),
    cidr: z.string().exactOptional(),
    dataset: z.string(),
    lapse: z.enum(['1H', '6H', '12H', '1D', '7D', '30D', '90D', '180D', '365D']),
    risk: z.enum(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH']),
    score: z.int().exactOptional(),
    self: z.string().exactOptional(),
    source: z.string(),
    timestamp: z.int(),
  })
  .refine((val) => ['debug'].every((key) => key in val))

export type IPLogOutput = z.infer<typeof IPLogOutputSchema>

export const IPLogCollectionOutputSchema = z
  .looseObject({ logs: z.array(IPLogOutputSchema), self: z.string().exactOptional() })
  .refine((val) => ['debug'].every((key) => key in val))

export type IPLogCollectionOutput = z.infer<typeof IPLogCollectionOutputSchema>

export const OSOutputSchema = z.object({
  code: z.string(),
  description: z.string(),
  family: z.string(),
  vendor: z.string(),
})

export type OSOutput = z.infer<typeof OSOutputSchema>

export const OriginAddressStatusOutputSchema = z.object({
  address: z.string(),
  created_at: z.int().exactOptional(),
  expiry: z.int().exactOptional(),
  log_id: z.string().exactOptional(),
  status: z.string(),
  updated_at: z.int().exactOptional(),
})

export type OriginAddressStatusOutput = z.infer<typeof OriginAddressStatusOutputSchema>

export const OriginAddressStatusCollectionOutputSchema = z.object({
  addresses: z.array(OriginAddressStatusOutputSchema),
  page: z.int(),
  page_size: z.int(),
  self: z.string(),
})

export type OriginAddressStatusCollectionOutput = z.infer<
  typeof OriginAddressStatusCollectionOutputSchema
>

export const OriginClientAnalysisOutputSchema = z.object({
  client_browser: z.int(),
  client_crawler: z.int(),
  client_email: z.int(),
  client_library: z.int(),
  client_mobile_browser: z.int(),
  client_multimedia_player: z.int(),
  client_offline_browser: z.int(),
  client_total: z.int(),
  client_ua_anonymizer: z.int(),
  client_unrecognized: z.int(),
  client_validator: z.int(),
  client_wap_browser: z.int(),
  crawler_feed_fetcher: z.int(),
  crawler_link_checker: z.int(),
  crawler_marketing: z.int(),
  crawler_screenshot_creator: z.int(),
  crawler_search_engine_bot: z.int(),
  crawler_site_monitor: z.int(),
  crawler_speed_tester: z.int(),
  crawler_tool: z.int(),
  crawler_total: z.int(),
  crawler_uncategorised: z.int(),
  crawler_unrecognized: z.int(),
  crawler_virus_scanner: z.int(),
  crawler_vulnerability_scanner: z.int(),
  crawler_web_scraper: z.int(),
  timestamp: z.int(),
  total: z.int(),
})

export type OriginClientAnalysisOutput = z.infer<typeof OriginClientAnalysisOutputSchema>

export const OriginClientAnalysisCollectionOutputSchema = z.object({
  data: z.array(OriginClientAnalysisOutputSchema),
  from_timestamp: z.int(),
  interval: z.string(),
  self: z.string(),
  to_timestamp: z.int(),
})

export type OriginClientAnalysisCollectionOutput = z.infer<
  typeof OriginClientAnalysisCollectionOutputSchema
>

export const OriginOutputSchema = z.object({
  actions: z.string(),
  addresses: z.string(),
  config: z.object({}),
  cookies: z.string(),
  created_at: z.int(),
  logs: z.string(),
  origin: z.string(),
  scripts: z.string(),
  self: z.string(),
  status: z.enum(['ENABLED', 'DISABLED']),
  token: z.string(),
  updated_at: z.int(),
})

export type OriginOutput = z.infer<typeof OriginOutputSchema>

export const OriginCollectionOutputSchema = z.object({
  origins: z.array(OriginOutputSchema),
  self: z.string(),
})

export type OriginCollectionOutput = z.infer<typeof OriginCollectionOutputSchema>

export const OriginCookieIdStatusOutputSchema = z.object({
  cookie_id: z.string(),
  created_at: z.int().exactOptional(),
  expiry: z.int().exactOptional(),
  log_id: z.string().exactOptional(),
  status: z.string(),
  updated_at: z.int().exactOptional(),
})

export type OriginCookieIdStatusOutput = z.infer<typeof OriginCookieIdStatusOutputSchema>

export const OriginCookieIdStatusCollectionOutputSchema = z.object({
  cookie_ids: z.array(OriginCookieIdStatusOutputSchema),
  page: z.int(),
  page_size: z.int(),
  self: z.string(),
})

export type OriginCookieIdStatusCollectionOutput = z.infer<
  typeof OriginCookieIdStatusCollectionOutputSchema
>

export const OriginScriptsOutputSchema = z.object({ detection: z.string(), self: z.string() })

export type OriginScriptsOutput = z.infer<typeof OriginScriptsOutputSchema>

export const OriginStatusDetailsOutputSchema = z.object({
  cardinality: z.int(),
  description: z.string(),
  self: z.string(),
  status: z.string(),
})

export type OriginStatusDetailsOutput = z.infer<typeof OriginStatusDetailsOutputSchema>

export const OriginStatusDetailsCollectionOutputSchema = z.object({
  list: z.array(OriginStatusDetailsOutputSchema),
  self: z.string(),
})

export type OriginStatusDetailsCollectionOutput = z.infer<
  typeof OriginStatusDetailsCollectionOutputSchema
>

export const OriginStatusOutputSchema = z.object({
  address: OriginAddressStatusOutputSchema.exactOptional(),
  cookie_id: OriginCookieIdStatusOutputSchema.exactOptional(),
  self: z.string(),
})

export type OriginStatusOutput = z.infer<typeof OriginStatusOutputSchema>

export const OriginTokenOutputSchema = z.object({
  created_at: z.int(),
  origin: z.string(),
  region_id: z.string(),
  self: z.string(),
  status: z.enum(['ENABLED', 'DISABLED']),
  updated_at: z.int(),
})

export type OriginTokenOutput = z.infer<typeof OriginTokenOutputSchema>

export const OriginTokenCollectionOutputSchema = z.object({
  self: z.string(),
  tokens: z.array(OriginTokenOutputSchema),
})

export type OriginTokenCollectionOutput = z.infer<typeof OriginTokenCollectionOutputSchema>

export const OriginTokenInputSchema = z.object({ origin: z.string() })

export type OriginTokenInput = z.infer<typeof OriginTokenInputSchema>

export const OriginTrafficAnalysisOutputSchema = z.object({
  asn_risky: z.int(),
  bots: z.int(),
  datacenters: z.int(),
  denylists: z.int(),
  network_country_mismatches: z.int(),
  score_high: z.int(),
  timestamp: z.int(),
  total: z.int(),
  webdrivers: z.int(),
})

export type OriginTrafficAnalysisOutput = z.infer<typeof OriginTrafficAnalysisOutputSchema>

export const OriginTrafficAnalysisCollectionOutputSchema = z.object({
  data: z.array(OriginTrafficAnalysisOutputSchema),
  from_timestamp: z.int(),
  interval: z.string(),
  self: z.string(),
  to_timestamp: z.int(),
})

export type OriginTrafficAnalysisCollectionOutput = z.infer<
  typeof OriginTrafficAnalysisCollectionOutputSchema
>

export const PrivateAclGroupListOutputSchema = z.object({
  content: z.string(),
  created_at: z.int(),
  description: z.string(),
  list_type: z.enum(['UNKNOWN', 'ALLOW', 'DENY']),
  name: z.string(),
  origins: AclGroupOriginCollectionOutputSchema.exactOptional(),
  resource_type: z.enum([
    'UNKNOWN',
    'CIDR',
    'COUNTRY',
    'CONTINENT',
    'AS',
    'DATACENTER',
    'USERAGENT',
  ]),
  self: z.string(),
  tags: z.array(z.string().regex(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/)),
  ttl: z.int().exactOptional(),
  updated_at: z.int(),
})

export type PrivateAclGroupListOutput = z.infer<typeof PrivateAclGroupListOutputSchema>

export const PrivateAclGroupListCollectionOutputSchema = z.object({
  lists: z.array(PrivateAclGroupListOutputSchema),
  self: z.string(),
})

export type PrivateAclGroupListCollectionOutput = z.infer<
  typeof PrivateAclGroupListCollectionOutputSchema
>

export const PrivateAclListCollectionOutputSchema = z.object({
  asns: z.array(z.int()).exactOptional(),
  cidrs: z.array(z.union([z.string(), z.string()])).exactOptional(),
  continents: z.array(z.enum(['AF', 'AN', 'AS', 'EU', 'NA', 'OC', 'SA'])).exactOptional(),
  countries: z
    .array(
      z.enum([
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
    )
    .exactOptional(),
  datacenters: z.array(z.string()).exactOptional(),
  self: z.string(),
  user_agents: z.array(z.string()).exactOptional(),
})

export type PrivateAclListCollectionOutput = z.infer<typeof PrivateAclListCollectionOutputSchema>

export const PublicAclGroupListOutputSchema = z.object({
  created_at: z.int(),
  description: z.string(),
  list_type: z.enum(['UNKNOWN', 'ALLOW', 'DENY']),
  name: z.string(),
  origins: AclGroupOriginCollectionOutputSchema.exactOptional(),
  resource_type: z.enum([
    'UNKNOWN',
    'CIDR',
    'COUNTRY',
    'CONTINENT',
    'AS',
    'DATACENTER',
    'USERAGENT',
  ]),
  self: z.string(),
  status: z.enum(['INACTIVE', 'ACTIVE', 'EXPIRED']).exactOptional(),
  tags: z.array(z.string().regex(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/)),
  ttl: z.int().exactOptional(),
  updated_at: z.int(),
})

export type PublicAclGroupListOutput = z.infer<typeof PublicAclGroupListOutputSchema>

export const PublicAclGroupListCollectionOutputSchema = z.object({
  lists: z.array(PublicAclGroupListOutputSchema),
  self: z.string(),
})

export type PublicAclGroupListCollectionOutput = z.infer<
  typeof PublicAclGroupListCollectionOutputSchema
>

export const V1ModelsSourceSourceOutputSchema = z.object({
  dataset: z.string(),
  description: z.string(),
  maximum_risk: z.enum(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH']),
  maximum_score: z.int(),
  minimum_risk: z.enum(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH']),
  minimum_score: z.int(),
  name: z.string(),
  refresh: z.enum(['1H', '6H', '12H', '1D', '7D', '30D', '90D', '180D', '365D']),
  self: z.string(),
  source: z.string(),
  time_ranges: z.array(z.string()),
  updated_at: z.int(),
  url: z.string(),
})

export type V1ModelsSourceSourceOutput = z.infer<typeof V1ModelsSourceSourceOutputSchema>

export const SourceCollectionOutputSchema = z.object({
  self: z.string(),
  sources: z.array(V1ModelsSourceSourceOutputSchema),
})

export type SourceCollectionOutput = z.infer<typeof SourceCollectionOutputSchema>

export const SourceTimeRangeOutputSchema = z.object({
  items: z.int(),
  lapse: z.enum(['1H', '6H', '12H', '1D', '7D', '30D', '90D', '180D', '365D']),
  risk: z.enum(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH']),
  score: z.int(),
  self: z.string(),
  source: z.string(),
  updated_at: z.int(),
})

export type SourceTimeRangeOutput = z.infer<typeof SourceTimeRangeOutputSchema>

export const TokenOutputSchema = z.object({
  created_at: z.int(),
  last_minute_bucket_init_value: z.int(),
  last_minute_bucket_refill_ratio: z.int(),
  last_minute_bucket_refresh: z.int(),
  last_minute_bucket_value: z.int(),
  last_month_bucket_init_value: z.int(),
  last_month_bucket_refresh: z.int(),
  last_month_bucket_value: z.int(),
  region_id: z.string(),
  self: z.string(),
  status: z.enum(['ENABLED', 'DISABLED']),
  updated_at: z.int(),
})

export type TokenOutput = z.infer<typeof TokenOutputSchema>

export const TypeOutputSchema = z.object({
  code: z.string(),
  description: z.string(),
  type: z.enum(['INTERACTIVE', 'CRAWLER', 'UNKNOWN']),
})

export type TypeOutput = z.infer<typeof TypeOutputSchema>

export const UAOutputSchema = z.object({
  agent: z.string(),
  classification: z.enum(['CRAWLER', 'CLIENT', 'UNKNOWN']),
  device: z.string(),
  engine: z.string(),
  family: z.string(),
  frequent: z.enum(['COMMON', 'RARE', 'VERY_RARE', 'UNKNOWN']),
  latest: z.string(),
  os: z.string(),
  self: z.string().exactOptional(),
  string: z.string(),
  type: z.string(),
  vendor: z.string(),
  version: z.string(),
})

export type UAOutput = z.infer<typeof UAOutputSchema>

export const UACollectionOutputSchema = z.object({
  results: z.array(UAOutputSchema),
  self: z.string(),
})

export type UACollectionOutput = z.infer<typeof UACollectionOutputSchema>

export const VendorOutputSchema = z.object({ code: z.string(), description: z.string() })

export type VendorOutput = z.infer<typeof VendorOutputSchema>

export const HTTPBearerSecurityScheme = { scheme: 'bearer', type: 'http' }

export const postV1AllowlistPrivateHandler = defineHandler({
  json: BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePostSchema,
  response: z.uuid(),
})

export const getV1AllowlistPrivateAllHandler = defineHandler({
  response: PrivateAclGroupListCollectionOutputSchema,
})

export const getV1AllowlistPrivateAllResourceTypeHandler = defineHandler({
  param: z.object({
    resource_type: z.enum(['cidr', 'country', 'continent', 'as', 'datacenter', 'useragent']),
  }),
  response: PrivateAclGroupListCollectionOutputSchema,
})

export const getV1AllowlistPrivateIpAddressHandler = defineHandler({
  param: z.object({ address: z.union([z.ipv4(), z.ipv6()]) }),
  response: AclListCollectionOutputSchema,
})

export const getV1AllowlistPrivateAllowlistIdHandler = defineHandler({
  param: z.object({ allowlist_id: z.uuid() }),
  response: PrivateAclGroupListOutputSchema,
})

export const putV1AllowlistPrivateAllowlistIdHandler = defineHandler({
  param: z.object({ allowlist_id: z.uuid() }),
  json: BodyUpdatePrivateAllowlistOfTheUserV1AllowlistPrivateAllowlistIdPutSchema,
  response: z.any(),
})

export const deleteV1AllowlistPrivateAllowlistIdHandler = defineHandler({
  param: z.object({ allowlist_id: z.uuid() }),
  response: z.any(),
})

export const getV1AllowlistPrivateAllowlistIdContentHandler = defineHandler({
  param: z.object({ allowlist_id: z.uuid() }),
  response: PrivateAclListCollectionOutputSchema,
})

export const putV1AllowlistPrivateAllowlistIdContentHandler = defineHandler({
  param: z.object({ allowlist_id: z.uuid() }),
  json: BodyUpdatePrivateContentOfTheAllowlistOfTheUserV1AllowlistPrivateAllowlistIdContentPutSchema,
  response: z.any(),
})

export const deleteV1AllowlistPrivateAllowlistIdContentHandler = defineHandler({
  param: z.object({ allowlist_id: z.uuid() }),
  response: z.any(),
})

export const putV1AllowlistPrivateAllowlistIdOriginHandler = defineHandler({
  param: z.object({ allowlist_id: z.uuid() }),
  json: BodyChangeStatusOfTheOriginAllowlistV1AllowlistPrivateAllowlistIdOriginPutSchema,
  response: z.any(),
})

export const getV1AllowlistPublicAllHandler = defineHandler({
  response: PublicAclGroupListCollectionOutputSchema,
})

export const getV1AllowlistPublicAllResourceTypeHandler = defineHandler({
  param: z.object({
    resource_type: z.enum(['cidr', 'country', 'continent', 'as', 'datacenter', 'useragent']),
  }),
  response: PublicAclGroupListCollectionOutputSchema,
})

export const getV1AllowlistPublicIpAddressHandler = defineHandler({
  param: z.object({ address: z.union([z.ipv4(), z.ipv6()]) }),
  response: AclListCollectionOutputSchema,
})

export const getV1AllowlistPublicOwnedHandler = defineHandler({
  response: PublicAclGroupListCollectionOutputSchema,
})

export const getV1AllowlistPublicOwnedResourceTypeHandler = defineHandler({
  param: z.object({
    resource_type: z.enum(['cidr', 'country', 'continent', 'as', 'datacenter', 'useragent']),
  }),
  response: PublicAclGroupListCollectionOutputSchema,
})

export const getV1AllowlistPublicAllowlistIdHandler = defineHandler({
  param: z.object({ allowlist_id: z.uuid() }),
  response: PublicAclGroupListOutputSchema,
})

export const putV1AllowlistPublicAllowlistIdHandler = defineHandler({
  param: z.object({ allowlist_id: z.uuid() }),
  json: BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPutSchema,
  response: z.any(),
})

export const deleteV1AllowlistPublicAllowlistIdHandler = defineHandler({
  param: z.object({ allowlist_id: z.uuid() }),
  response: z.any(),
})

export const putV1AllowlistPublicAllowlistIdOriginHandler = defineHandler({
  param: z.object({ allowlist_id: z.uuid() }),
  json: BodyChangeStatusOfTheOriginAllowlistV1AllowlistPublicAllowlistIdOriginPutSchema,
  response: z.any(),
})

export const getV1AsnIpIpAddressHandler = defineHandler({
  param: z.object({ ip_address: z.string() }),
  response: AutonomousSystemPrefixOutputSchema,
})

export const postV1AsnPrefixHandler = defineHandler({
  json: BodyQueryAsnPrefixInformationV1AsnPrefixPostSchema,
  response: AutonomousSystemPrefixOutputSchema,
})

export const getV1AsnRegistryAllHandler = defineHandler({
  response: z.array(AutonomousSystemRegistryOutputSchema),
})

export const getV1AsnRegistryCodeHandler = defineHandler({
  param: z.object({ code: z.enum(['iana', 'arin', 'ripencc', 'afrinic', 'apnic', 'lacnic']) }),
  response: AutonomousSystemRegistryOutputSchema,
})

export const getV1AsnStatusAllHandler = defineHandler({
  response: z.array(AutonomousSystemStatusOutputSchema),
})

export const getV1AsnStatusCodeHandler = defineHandler({
  param: z.object({ code: z.enum(['assigned', 'reserved', 'available', 'allocated']) }),
  response: AutonomousSystemStatusOutputSchema,
})

export const getV1AsnNumberHandler = defineHandler({
  param: z.object({
    number: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: AutonomousSystemOutputSchema,
})

export const getV1AsnNumberPrefixesHandler = defineHandler({
  param: z.object({
    number: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: AutonomousSystemPrefixesOutputSchema,
})

export const postV1AssessIpHandler = defineHandler({
  json: z
    .array(z.string())
    .min(1)
    .max(500)
    .refine((val) => new Set(val).size === val.length),
  response: IPAssessmentCollectionOutputSchema,
})

export const postV1AssessIpCsvHandler = defineHandler({
  query: z.object({
    strict_parse: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'When `true`, if any IP address entry in the file is malformed, the assessment is canceled. If `false`, the malformed IP addresses are ignored. Default is `false`.',
      })
      .exactOptional(),
  }),
  form: BodyAssessIpSetCsvV1AssessIpCsvPostSchema,
  response: IPAssessmentCollectionOutputSchema,
})

export const getV1AssessIpIpAddressHandler = defineHandler({
  param: z.object({ ip_address: z.string() }),
  response: IPAssessmentOutputSchema,
})

export const getV1DatacenterIpIpAddressHandler = defineHandler({
  param: z.object({ ip_address: z.string() }),
  response: DatacenterPrefixOutputSchema,
})

export const postV1DatacenterPrefixHandler = defineHandler({
  json: BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPostSchema,
  response: DatacenterPrefixOutputSchema,
})

export const getV1DatacenterDatacenterIdHandler = defineHandler({
  param: z.object({ datacenter_id: z.string().regex(/^[A-Z0-9_]+/) }),
  response: DatacenterOutputSchema,
})

export const getV1DatacenterDatacenterIdPrefixesHandler = defineHandler({
  param: z.object({ datacenter_id: z.string() }),
  response: DatacenterPrefixesOutputSchema,
})

export const getV1DatasetIpHandler = defineHandler({ response: DatasetTypeCollectionOutputSchema })

export const getV1DatasetIpNameHandler = defineHandler({
  param: z.object({ name: z.string().regex(/^([A-Z0-9\_]+)$/) }),
  response: DatasetTypeOutputSchema,
})

export const postV1DenylistPrivateHandler = defineHandler({
  json: BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePostSchema,
  response: z.uuid(),
})

export const getV1DenylistPrivateAllHandler = defineHandler({
  response: PrivateAclGroupListCollectionOutputSchema,
})

export const getV1DenylistPrivateAllResourceTypeHandler = defineHandler({
  param: z.object({
    resource_type: z.enum(['cidr', 'country', 'continent', 'as', 'datacenter', 'useragent']),
  }),
  response: PrivateAclGroupListCollectionOutputSchema,
})

export const getV1DenylistPrivateIpAddressHandler = defineHandler({
  param: z.object({ address: z.union([z.ipv4(), z.ipv6()]) }),
  response: AclListCollectionOutputSchema,
})

export const getV1DenylistPrivateDenylistIdHandler = defineHandler({
  param: z.object({ denylist_id: z.uuid() }),
  response: PrivateAclGroupListOutputSchema,
})

export const putV1DenylistPrivateDenylistIdHandler = defineHandler({
  param: z.object({ denylist_id: z.uuid() }),
  json: BodyUpdatePrivateDenylistOfTheUserV1DenylistPrivateDenylistIdPutSchema,
  response: z.any(),
})

export const deleteV1DenylistPrivateDenylistIdHandler = defineHandler({
  param: z.object({ denylist_id: z.uuid() }),
  response: z.any(),
})

export const getV1DenylistPrivateDenylistIdContentHandler = defineHandler({
  param: z.object({ denylist_id: z.uuid() }),
  response: PrivateAclListCollectionOutputSchema,
})

export const putV1DenylistPrivateDenylistIdContentHandler = defineHandler({
  param: z.object({ denylist_id: z.uuid() }),
  json: BodyUpdatePrivateContentOfTheDenylistOfTheUserV1DenylistPrivateDenylistIdContentPutSchema,
  response: z.any(),
})

export const deleteV1DenylistPrivateDenylistIdContentHandler = defineHandler({
  param: z.object({ denylist_id: z.uuid() }),
  response: z.any(),
})

export const putV1DenylistPrivateDenylistIdOriginHandler = defineHandler({
  param: z.object({ denylist_id: z.uuid() }),
  json: BodyChangeStatusOfTheOriginDenylistV1DenylistPrivateDenylistIdOriginPutSchema,
  response: z.any(),
})

export const getV1DenylistPublicAllHandler = defineHandler({
  response: PublicAclGroupListCollectionOutputSchema,
})

export const getV1DenylistPublicAllResourceTypeHandler = defineHandler({
  param: z.object({
    resource_type: z.enum(['cidr', 'country', 'continent', 'as', 'datacenter', 'useragent']),
  }),
  response: PublicAclGroupListCollectionOutputSchema,
})

export const getV1DenylistPublicIpAddressHandler = defineHandler({
  param: z.object({ address: z.union([z.ipv4(), z.ipv6()]) }),
  response: AclListCollectionOutputSchema,
})

export const getV1DenylistPublicOwnedHandler = defineHandler({
  response: PublicAclGroupListCollectionOutputSchema,
})

export const getV1DenylistPublicOwnedResourceTypeHandler = defineHandler({
  param: z.object({
    resource_type: z.enum(['cidr', 'country', 'continent', 'as', 'datacenter', 'useragent']),
  }),
  response: PublicAclGroupListCollectionOutputSchema,
})

export const getV1DenylistPublicDenylistIdHandler = defineHandler({
  param: z.object({ denylist_id: z.uuid() }),
  response: PublicAclGroupListOutputSchema,
})

export const putV1DenylistPublicDenylistIdHandler = defineHandler({
  param: z.object({ denylist_id: z.uuid() }),
  json: BodyChangeStatusOfTheDenylistV1DenylistPublicDenylistIdPutSchema,
  response: z.any(),
})

export const deleteV1DenylistPublicDenylistIdHandler = defineHandler({
  param: z.object({ denylist_id: z.uuid() }),
  response: z.any(),
})

export const putV1DenylistPublicDenylistIdOriginHandler = defineHandler({
  param: z.object({ denylist_id: z.uuid() }),
  json: BodyChangeStatusOfTheOriginDenylistV1DenylistPublicDenylistIdOriginPutSchema,
  response: z.any(),
})

export const getV1DenylistReportedIpHandler = defineHandler({
  query: z.object({
    dataset: z
      .string()
      .regex(/^([A-Z0-9\_]+)$/)
      .meta({
        description:
          'The dataset list type to filter for. Must be uppercase, numbers and underscore',
      })
      .exactOptional(),
    reported_before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'Restricts the result displaying only the IP addresses reported before `reported_before`. It must be a UNIX timestamp in seconds.',
      })
      .exactOptional(),
    reported_after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'Restricts the result displaying only the IP addresses reported after `reported_after`. It must be a UNIX timestamp in seconds.',
      })
      .exactOptional(),
    expires_before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'Restricts the result displaying only the IP addresses that will expire before `expires_before`. It must be a UNIX timestamp in seconds greater than the current UNIX timestamp.',
      })
      .exactOptional(),
    expires_after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'Restricts the result displaying only the IP addresses that will expire after `expires_after`. It must be a UNIX timestamp in seconds greater than the current UNIX timestamp.',
      })
      .exactOptional(),
    greater_than: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'Restricts the result displaying only the IP addresses reported more times than `greater_than`. It must be an integer greater than 0.',
      })
      .exactOptional(),
    less_than: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'Restricts the result displaying only the IP addresses reported less times than `less_than`. It must be an integer greater than 1.',
      })
      .exactOptional(),
    ip_protocol_version: z
      .enum(['ALL', 'IPV4', 'IPV6'])
      .default('ALL')
      .meta({
        description:
          'Restrict the result displaying the IP protocol version requested (IPV4 or IPV6) or both (ALL). Some output formats MUST filter by IP protocol version first.',
      })
      .exactOptional(),
    output_format: z
      .enum(['JSON', 'CSV', 'AWS-WAF'])
      .default('JSON')
      .meta({ description: 'The output format of the datasets.' })
      .exactOptional(),
  }),
  response: IPListCollectionOutputSchema,
})

export const deleteV1DenylistReportedIpAllHandler = defineHandler({ response: z.any() })

export const getV1DenylistReportedIpIpAddressHandler = defineHandler({
  param: z.object({ ip_address: z.string() }),
  response: IPListOutputSchema,
})

export const deleteV1DenylistReportedIpIpAddressHandler = defineHandler({
  param: z.object({ ip_address: z.string() }),
  response: z.any(),
})

export const postV1GeoHandler = defineHandler({
  json: z
    .array(z.string())
    .min(1)
    .max(500)
    .refine((val) => new Set(val).size === val.length),
  response: GeoIPCollectionOutputSchema,
})

export const postV1GeoCsvHandler = defineHandler({
  query: z.object({
    strict_parse: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'When `true`, if any IP address entry in the file is malformed, the assessment is canceled. If `false`, the malformed IP addresses are ignored. Default is `false`.',
      })
      .exactOptional(),
  }),
  form: BodyAssessIpSetCsvV1GeoCsvPostSchema,
  response: GeoIPCollectionOutputSchema,
})

export const getV1GeoIpAddressHandler = defineHandler({
  param: z.object({ ip_address: z.string() }),
  response: GeoIPOutputSchema,
})

export const getV1LogIpIdLogchangeIdHandler = defineHandler({
  param: z.object({
    logchange_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: IPLogOutputSchema,
})

export const getV1LogIpIpAddressHandler = defineHandler({
  param: z.object({
    ip_address: z.string().meta({ description: 'The IPv4 or IPv6 address to asses the risk' }),
  }),
  query: z.object({
    dataset: z
      .string()
      .regex(/^([A-Z0-9\_]+)$/)
      .meta({ description: 'The name of the dataset to restrict the query' })
      .exactOptional(),
    logged_after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after this value.',
      })
      .exactOptional(),
  }),
  response: IPLogCollectionOutputSchema,
})

export const getV1OriginHandler = defineHandler({
  query: z.object({ query: z.string().meta({ description: 'The origin site to query' }) }),
  response: OriginOutputSchema,
})

export const putV1OriginHandler = defineHandler({
  json: BodyUpdateConfigurationOriginV1OriginPutSchema,
  response: z.object({}),
})

export const getV1OriginAddressesHandler = defineHandler({
  query: z.object({
    query: z.string().meta({ description: 'The origin site to query' }),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .meta({ description: 'The page to be returned' })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20)
      .meta({ description: 'The number of items per page' })
      .exactOptional(),
  }),
  response: OriginAddressStatusCollectionOutputSchema,
})

export const getV1OriginAllHandler = defineHandler({ response: OriginCollectionOutputSchema })

export const getV1OriginClientAnalysisHandler = defineHandler({
  query: z.object({
    query: z.string().meta({ description: 'The origin site to query' }),
    interval: z
      .literal('HOURLY')
      .meta({ description: 'The data inteval to aggregate the result dataset' }),
    from_timestamp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after or equal to this value.',
      }),
    to_timestamp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged before this value.',
      })
      .exactOptional(),
  }),
  response: OriginClientAnalysisCollectionOutputSchema,
})

export const getV1OriginCookiesHandler = defineHandler({
  query: z.object({
    query: z.string().meta({ description: 'The origin site to query' }),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .meta({ description: 'The page to be returned' })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20)
      .meta({ description: 'The number of items per page' })
      .exactOptional(),
  }),
  response: OriginCookieIdStatusCollectionOutputSchema,
})

export const getV1OriginScriptsHandler = defineHandler({
  query: z.object({ query: z.string().meta({ description: 'The origin site to query' }) }),
  response: OriginScriptsOutputSchema,
})

export const postV1OriginStatusHandler = defineHandler({
  query: z.object({ query: z.string().meta({ description: 'The origin site to query' }) }),
  json: BodyQueryOriginStatusV1OriginStatusPostSchema,
  response: OriginStatusOutputSchema,
})

export const getV1OriginStatusDetailStatusIdHandler = defineHandler({
  param: z.object({
    status_id: z
      .enum(['pass', 'block', 'challenge', 'bypass', 'ignore'])
      .meta({ description: 'The status id to query the details' }),
  }),
  response: OriginStatusDetailsOutputSchema,
})

export const getV1OriginStatusDetailsHandler = defineHandler({
  response: OriginStatusDetailsCollectionOutputSchema,
})

export const getV1OriginTrafficAnalysisHandler = defineHandler({
  query: z.object({
    query: z.string().meta({ description: 'The origin site to query' }),
    interval: z
      .literal('HOURLY')
      .meta({ description: 'The data inteval to aggregate the result dataset' }),
    from_timestamp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after or equal to this value.',
      }),
    to_timestamp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged before this value.',
      })
      .exactOptional(),
  }),
  response: OriginTrafficAnalysisCollectionOutputSchema,
})

export const postV1OriginTokenHandler = defineHandler({
  json: BodyQueryOriginTokenInfoV1OriginTokenPostSchema,
  response: OriginTokenOutputSchema,
})

export const deleteV1OriginTokenHandler = defineHandler({
  json: BodyDeleteTokenV1OriginTokenDeleteSchema,
  response: z.any(),
})

export const getV1OriginTokenAllHandler = defineHandler({
  response: OriginTokenCollectionOutputSchema,
})

export const putV1OriginTokenDisableHandler = defineHandler({
  json: BodyDisableOriginTokenV1OriginTokenDisablePutSchema,
  response: z.any(),
})

export const putV1OriginTokenEnableHandler = defineHandler({
  json: BodyEnableOriginTokenV1OriginTokenEnablePutSchema,
  response: z.any(),
})

export const postV1OriginTokenNewHandler = defineHandler({
  json: OriginTokenInputSchema,
  response: OriginTokenOutputSchema,
})

export const getV1SourceIpHandler = defineHandler({ response: SourceCollectionOutputSchema })

export const getV1SourceIpSourceHandler = defineHandler({
  param: z.object({ source: z.string().regex(/^([A-Z0-9\_]+)$/) }),
  response: V1ModelsSourceSourceOutputSchema,
})

export const getV1SourceIpSourceRangeTimeRangeHandler = defineHandler({
  param: z.object({
    source: z.string().regex(/^([A-Z0-9\_]+)$/),
    time_range: z.enum(['1H', '6H', '12H', '1D', '7D', '30D', '90D', '180D', '365D']),
  }),
  response: SourceTimeRangeOutputSchema,
})

export const getV1TokenHandler = defineHandler({ response: TokenOutputSchema })

export const getV1TokenActivityHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .meta({ description: 'The page to be returned' })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20)
      .meta({ description: 'The number of items per page' })
      .exactOptional(),
  }),
  response: ActivityCollectionOutputSchema,
})

export const postV1UaHandler = defineHandler({
  json: z
    .array(z.string())
    .min(1)
    .max(100)
    .refine((val) => new Set(val).size === val.length),
  response: UACollectionOutputSchema,
})

export const postV1UaCsvHandler = defineHandler({
  form: BodyParseUserAgentsCsvV1UaCsvPostSchema,
  response: UACollectionOutputSchema,
})

export const getV1UaDeviceCodeHandler = defineHandler({
  param: z.object({ code: z.string().regex(/^[A-Z0-9_]+/) }),
  response: DeviceOutputSchema,
})

export const getV1UaFamilyCodeHandler = defineHandler({
  param: z.object({ code: z.string().regex(/^[A-Z0-9_]+/) }),
  response: FamilyOutputSchema,
})

export const getV1UaOsCodeHandler = defineHandler({
  param: z.object({ code: z.string().regex(/^[A-Z0-9_]+/) }),
  response: OSOutputSchema,
})

export const getV1UaTypeCodeHandler = defineHandler({
  param: z.object({ code: z.string().regex(/^[A-Z0-9_]+/) }),
  response: TypeOutputSchema,
})

export const getV1UaVendorCodeHandler = defineHandler({
  param: z.object({ code: z.string().regex(/^[A-Z0-9_]+/) }),
  response: VendorOutputSchema,
})

export const getV1UaUserAgentUrlencodedHandler = defineHandler({
  param: z.object({ user_agent_urlencoded: z.string() }),
  response: UAOutputSchema,
})
