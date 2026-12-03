import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AclGroupOriginOutputSchema = type({
  created_at: 'number.integer',
  origin: 'string',
  self: 'string',
  status: "'INACTIVE' | 'ACTIVE' | 'EXPIRED'",
  updated_at: 'number.integer',
}).configure({ ref: 'AclGroupOriginOutput' })

export type AclGroupOriginOutput = typeof AclGroupOriginOutputSchema.infer

export const AclGroupOriginCollectionOutputSchema = type({
  lists: type(AclGroupOriginOutputSchema).array(),
  self: 'string',
}).configure({ ref: 'AclGroupOriginCollectionOutput' })

export type AclGroupOriginCollectionOutput = typeof AclGroupOriginCollectionOutputSchema.infer

export const AclListCollectionOutputSchema = type({
  'asns?': 'string[]',
  'cidrs?': 'string[]',
  'continents?': 'string[]',
  'countries?': 'string[]',
  'datacenters?': 'string[]',
  'reported?': 'string[]',
  self: 'string',
}).configure({ ref: 'AclListCollectionOutput' })

export type AclListCollectionOutput = typeof AclListCollectionOutputSchema.infer

export const V1ModelsTokenSourceOutputSchema = type({
  address: 'string',
  body: 'string',
  method: 'string',
  status_code: 'number.integer',
  ua_string: 'string',
  uri: 'string',
}).configure({ ref: 'v1__models__token__SourceOutput' })

export type V1ModelsTokenSourceOutput = typeof V1ModelsTokenSourceOutputSchema.infer

export const ActivityOutputSchema = type({
  created_at: 'number.integer',
  data: type({}),
  description: 'string',
  event: 'string',
  self: 'string',
  source: V1ModelsTokenSourceOutputSchema,
}).configure({ ref: 'ActivityOutput' })

export type ActivityOutput = typeof ActivityOutputSchema.infer

export const ActivityCollectionOutputSchema = type({
  activities: type(ActivityOutputSchema).array(),
  page: 'number.integer',
  page_size: 'number.integer',
  self: 'string',
}).configure({ ref: 'ActivityCollectionOutput' })

export type ActivityCollectionOutput = typeof ActivityCollectionOutputSchema.infer

export const AutonomousSystemOutputSchema = type({
  country_code: type.enumerated(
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
  ),
  'description?': 'string',
  name: 'string',
  prefixes: 'string',
  registry: 'string',
  'registry_date?': type('string').and(/^(\d{4})(\d{2})(\d{2})$/),
  'risk?': "'UNKNOWN' | 'LOW' | 'MEDIUM' | 'HIGH'",
  'score?': 'number.integer',
  'self?': 'string',
  status: 'string',
}).configure({ ref: 'AutonomousSystemOutput' })

export type AutonomousSystemOutput = typeof AutonomousSystemOutputSchema.infer

export const AutonomousSystemPrefixOutputSchema = type({
  'asn?': 'string',
  description: 'string',
  mantainer: 'string',
  object_type: 'string',
  'registry_date?': type('string').and(/^(\d{4})(\d{2})(\d{2})$/),
  'registry_status?': 'string',
  'risk?': "'UNKNOWN' | 'LOW' | 'MEDIUM' | 'HIGH'",
  'score?': 'number.integer',
  'self?': 'string',
})
  .describe('AutonomousSystemPrefixResponse class to return the information to the user')
  .configure({ ref: 'AutonomousSystemPrefixOutput' })

export type AutonomousSystemPrefixOutput = typeof AutonomousSystemPrefixOutputSchema.infer

export const AutonomousSystemPrefixesOutputSchema = type({
  'asn?': 'string',
  prefixes_v4: type(AutonomousSystemPrefixOutputSchema).array(),
  prefixes_v6: type(AutonomousSystemPrefixOutputSchema).array(),
  self: 'string',
}).configure({ ref: 'AutonomousSystemPrefixesOutput' })

export type AutonomousSystemPrefixesOutput = typeof AutonomousSystemPrefixesOutputSchema.infer

export const AutonomousSystemRegistryOutputSchema = type({
  code: 'string',
  name: 'string',
  self: 'string',
})
  .describe('The Registry information')
  .configure({ ref: 'AutonomousSystemRegistryOutput' })

export type AutonomousSystemRegistryOutput = typeof AutonomousSystemRegistryOutputSchema.infer

export const AutonomousSystemStatusOutputSchema = type({
  code: 'string',
  name: 'string',
  self: 'string',
})
  .describe('The Status information')
  .configure({ ref: 'AutonomousSystemStatusOutput' })

export type AutonomousSystemStatusOutput = typeof AutonomousSystemStatusOutputSchema.infer

export const BodyAssessIpSetCsvV1AssessIpCsvPostSchema = type({
  csv_file: type('File').describe('The CSV file with the IP addresses'),
}).configure({ ref: 'Body_assess_ip_set_csv_v1_assess_ip_csv_post' })

export type BodyAssessIpSetCsvV1AssessIpCsvPost =
  typeof BodyAssessIpSetCsvV1AssessIpCsvPostSchema.infer

export const BodyAssessIpSetCsvV1GeoCsvPostSchema = type({
  csv_file: type('File').describe('The CSV file with the IP addresses'),
}).configure({ ref: 'Body_assess_ip_set_csv_v1_geo_csv_post' })

export type BodyAssessIpSetCsvV1GeoCsvPost = typeof BodyAssessIpSetCsvV1GeoCsvPostSchema.infer

export const BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPutSchema = type({
  status: type("'ACTIVE' | 'INACTIVE'").describe('The status of the list. ACTIVE or INACTIVE'),
}).configure({ ref: 'Body_change_status_of_the_allowlist_v1_allowlist_public__allowlist_id__put' })

export type BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPut =
  typeof BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPutSchema.infer

export const BodyChangeStatusOfTheDenylistV1DenylistPublicDenylistIdPutSchema = type({
  status: type("'ACTIVE' | 'INACTIVE'").describe('The status of the list. ACTIVE or INACTIVE'),
}).configure({ ref: 'Body_change_status_of_the_denylist_v1_denylist_public__denylist_id__put' })

export type BodyChangeStatusOfTheDenylistV1DenylistPublicDenylistIdPut =
  typeof BodyChangeStatusOfTheDenylistV1DenylistPublicDenylistIdPutSchema.infer

export const BodyChangeStatusOfTheOriginAllowlistV1AllowlistPrivateAllowlistIdOriginPutSchema =
  type({
    origin: type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'))
      .describe('The protocol and domain of the origin to change the status'),
    status: type("'ACTIVE' | 'INACTIVE' | 'DELETED'").describe(
      'The status of the list. ACTIVE, INACTIVE, DELETED',
    ),
  }).configure({
    ref: 'Body_change_status_of_the_origin_allowlist_v1_allowlist_private__allowlist_id__origin_put',
  })

export type BodyChangeStatusOfTheOriginAllowlistV1AllowlistPrivateAllowlistIdOriginPut =
  typeof BodyChangeStatusOfTheOriginAllowlistV1AllowlistPrivateAllowlistIdOriginPutSchema.infer

export const BodyChangeStatusOfTheOriginAllowlistV1AllowlistPublicAllowlistIdOriginPutSchema = type(
  {
    origin: type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'))
      .describe('The protocol and domain of the origin to change the status'),
    status: type("'ACTIVE' | 'INACTIVE' | 'DELETED'").describe(
      'The status of the list. ACTIVE, INACTIVE, DELETED',
    ),
  },
).configure({
  ref: 'Body_change_status_of_the_origin_allowlist_v1_allowlist_public__allowlist_id__origin_put',
})

export type BodyChangeStatusOfTheOriginAllowlistV1AllowlistPublicAllowlistIdOriginPut =
  typeof BodyChangeStatusOfTheOriginAllowlistV1AllowlistPublicAllowlistIdOriginPutSchema.infer

export const BodyChangeStatusOfTheOriginDenylistV1DenylistPrivateDenylistIdOriginPutSchema = type({
  origin: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'))
    .describe('The protocol and domain of the origin to change the status'),
  status: type("'ACTIVE' | 'INACTIVE' | 'DELETED'").describe(
    'The status of the list. ACTIVE, INACTIVE, DELETED',
  ),
}).configure({
  ref: 'Body_change_status_of_the_origin_denylist_v1_denylist_private__denylist_id__origin_put',
})

export type BodyChangeStatusOfTheOriginDenylistV1DenylistPrivateDenylistIdOriginPut =
  typeof BodyChangeStatusOfTheOriginDenylistV1DenylistPrivateDenylistIdOriginPutSchema.infer

export const BodyChangeStatusOfTheOriginDenylistV1DenylistPublicDenylistIdOriginPutSchema = type({
  origin: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'))
    .describe('The protocol and domain of the origin to change the status'),
  status: type("'ACTIVE' | 'INACTIVE' | 'DELETED'").describe(
    'The status of the list. ACTIVE, INACTIVE, DELETED',
  ),
}).configure({
  ref: 'Body_change_status_of_the_origin_denylist_v1_denylist_public__denylist_id__origin_put',
})

export type BodyChangeStatusOfTheOriginDenylistV1DenylistPublicDenylistIdOriginPut =
  typeof BodyChangeStatusOfTheOriginDenylistV1DenylistPublicDenylistIdOriginPutSchema.infer

export const PrivateAclGroupListInputSchema = type({
  description: 'string',
  name: 'string',
  resource_type: "'UNKNOWN' | 'CIDR' | 'COUNTRY' | 'CONTINENT' | 'AS' | 'DATACENTER' | 'USERAGENT'",
  tags: type(type('string').and(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/)).array(),
  'ttl?': 'number.integer',
}).configure({ ref: 'PrivateAclGroupListInput' })

export type PrivateAclGroupListInput = typeof PrivateAclGroupListInputSchema.infer

export const BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePostSchema = type({
  payload: PrivateAclGroupListInputSchema.describe(
    'The information needed to create a new allowlist',
  ),
}).configure({ ref: 'Body_create_private_allowlist_of_the_user_v1_allowlist_private_post' })

export type BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePost =
  typeof BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePostSchema.infer

export const BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePostSchema = type({
  payload: PrivateAclGroupListInputSchema.describe(
    'The information needed to create a new denylist',
  ),
}).configure({ ref: 'Body_create_private_denylist_of_the_user_v1_denylist_private_post' })

export type BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePost =
  typeof BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePostSchema.infer

export const BodyDeleteTokenV1OriginTokenDeleteSchema = type({
  origin_token_id: 'string',
}).configure({ ref: 'Body_delete_token_v1_origin_token_delete' })

export type BodyDeleteTokenV1OriginTokenDelete =
  typeof BodyDeleteTokenV1OriginTokenDeleteSchema.infer

export const BodyDisableOriginTokenV1OriginTokenDisablePutSchema = type({
  origin_token_id: 'string',
}).configure({ ref: 'Body_disable_origin_token_v1_origin_token_disable_put' })

export type BodyDisableOriginTokenV1OriginTokenDisablePut =
  typeof BodyDisableOriginTokenV1OriginTokenDisablePutSchema.infer

export const BodyEnableOriginTokenV1OriginTokenEnablePutSchema = type({
  origin_token_id: 'string',
}).configure({ ref: 'Body_enable_origin_token_v1_origin_token_enable_put' })

export type BodyEnableOriginTokenV1OriginTokenEnablePut =
  typeof BodyEnableOriginTokenV1OriginTokenEnablePutSchema.infer

export const BodyParseUserAgentsCsvV1UaCsvPostSchema = type({
  csv_file: type('File').describe('The CSV file with the User Agents to parse'),
}).configure({ ref: 'Body_parse_user_agents_csv_v1_ua_csv_post' })

export type BodyParseUserAgentsCsvV1UaCsvPost = typeof BodyParseUserAgentsCsvV1UaCsvPostSchema.infer

export const BodyQueryAsnPrefixInformationV1AsnPrefixPostSchema = type({
  prefix: 'string',
}).configure({ ref: 'Body_query_asn_prefix_information_v1_asn_prefix_post' })

export type BodyQueryAsnPrefixInformationV1AsnPrefixPost =
  typeof BodyQueryAsnPrefixInformationV1AsnPrefixPostSchema.infer

export const BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPostSchema = type({
  prefix: 'string',
}).configure({ ref: 'Body_query_datacenter_prefix_information_v1_datacenter_prefix_post' })

export type BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPost =
  typeof BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPostSchema.infer

export const BodyQueryOriginStatusV1OriginStatusPostSchema = type({
  'address?': type('string.ip.v4 | string.ip.v6').describe('The IP address to query the status'),
  'cookie_id?': type('string.uuid').describe('The cookie id to query the status'),
}).configure({ ref: 'Body_query_origin_status_v1_origin_status_post' })

export type BodyQueryOriginStatusV1OriginStatusPost =
  typeof BodyQueryOriginStatusV1OriginStatusPostSchema.infer

export const BodyQueryOriginTokenInfoV1OriginTokenPostSchema = type({
  origin_token_id: 'string',
}).configure({ ref: 'Body_query_origin_token_info_v1_origin_token_post' })

export type BodyQueryOriginTokenInfoV1OriginTokenPost =
  typeof BodyQueryOriginTokenInfoV1OriginTokenPostSchema.infer

export const BodyUpdateConfigurationOriginV1OriginPutSchema = type({
  'config?': type({}).describe('The configuration information to store in the origin.'),
  origin: type('string').describe('The origin site to modify the configruation'),
}).configure({ ref: 'Body_update_configuration_origin_v1_origin_put' })

export type BodyUpdateConfigurationOriginV1OriginPut =
  typeof BodyUpdateConfigurationOriginV1OriginPutSchema.infer

export const BodyUpdatePrivateAllowlistOfTheUserV1AllowlistPrivateAllowlistIdPutSchema = type({
  'description?': type('string').describe('The human readable full description of the list'),
  'name?': type('string').describe('The name of the list'),
  'tags?': type(type('string').and(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/))
    .array()
    .describe('The list of tags to associate with the list'),
  'ttl?': type('number.integer').describe(
    'Optional. The Time To Live (TTL) of a resource in the list in seconds.',
  ),
}).configure({
  ref: 'Body_update_private_allowlist_of_the_user_v1_allowlist_private__allowlist_id__put',
})

export type BodyUpdatePrivateAllowlistOfTheUserV1AllowlistPrivateAllowlistIdPut =
  typeof BodyUpdatePrivateAllowlistOfTheUserV1AllowlistPrivateAllowlistIdPutSchema.infer

export const BodyUpdatePrivateContentOfTheAllowlistOfTheUserV1AllowlistPrivateAllowlistIdContentPutSchema =
  type({
    'append?': type('string[]').describe('The name of the resources to append to the allowlist'),
    'remove?': type('string[]').describe('The name of the resources to remove from the allowlist'),
  }).configure({
    ref: 'Body_update_private_content_of_the_allowlist_of_the_user_v1_allowlist_private__allowlist_id__content_put',
  })

export type BodyUpdatePrivateContentOfTheAllowlistOfTheUserV1AllowlistPrivateAllowlistIdContentPut =
  typeof BodyUpdatePrivateContentOfTheAllowlistOfTheUserV1AllowlistPrivateAllowlistIdContentPutSchema.infer

export const BodyUpdatePrivateContentOfTheDenylistOfTheUserV1DenylistPrivateDenylistIdContentPutSchema =
  type({
    'append?': type('string[]').describe('The name of the resources to append to the denylist'),
    'remove?': type('string[]').describe('The name of the resources to remove from the denylist'),
  }).configure({
    ref: 'Body_update_private_content_of_the_denylist_of_the_user_v1_denylist_private__denylist_id__content_put',
  })

export type BodyUpdatePrivateContentOfTheDenylistOfTheUserV1DenylistPrivateDenylistIdContentPut =
  typeof BodyUpdatePrivateContentOfTheDenylistOfTheUserV1DenylistPrivateDenylistIdContentPutSchema.infer

export const BodyUpdatePrivateDenylistOfTheUserV1DenylistPrivateDenylistIdPutSchema = type({
  'description?': type('string').describe('The human readable full description of the list'),
  'name?': type('string').describe('The name of the list'),
  'tags?': type(type('string').and(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/))
    .array()
    .describe('The list of tags to associate with the list'),
  'ttl?': type('number.integer').describe(
    'Optional. The Time To Live (TTL) of a resource in the list in seconds.',
  ),
}).configure({
  ref: 'Body_update_private_denylist_of_the_user_v1_denylist_private__denylist_id__put',
})

export type BodyUpdatePrivateDenylistOfTheUserV1DenylistPrivateDenylistIdPut =
  typeof BodyUpdatePrivateDenylistOfTheUserV1DenylistPrivateDenylistIdPutSchema.infer

export const DatacenterOutputSchema = type({
  asn: 'string',
  'description?': 'string',
  name: 'string',
  prefixes: 'string',
  'risk?': "'UNKNOWN' | 'LOW' | 'MEDIUM' | 'HIGH'",
  'score?': 'number.integer',
  self: 'string',
  source: 'string',
  'status?': "'disabled' | 'enabled'",
}).configure({ ref: 'DatacenterOutput' })

export type DatacenterOutput = typeof DatacenterOutputSchema.infer

export const DatacenterPrefixOutputSchema = type({
  datacenter: 'string',
  'ip_abuse_total?': 'number.integer',
  'max_score?': 'number.integer',
  'min_score?': 'number.integer',
  'risk?': "'UNKNOWN' | 'LOW' | 'MEDIUM' | 'HIGH'",
  'score?': 'number.integer',
  'self?': 'string',
}).configure({ ref: 'DatacenterPrefixOutput' })

export type DatacenterPrefixOutput = typeof DatacenterPrefixOutputSchema.infer

export const DatacenterPrefixesOutputSchema = type({
  prefixes_v4: type(DatacenterPrefixOutputSchema).array(),
  prefixes_v6: type(DatacenterPrefixOutputSchema).array(),
  self: 'string',
}).configure({ ref: 'DatacenterPrefixesOutput' })

export type DatacenterPrefixesOutput = typeof DatacenterPrefixesOutputSchema.infer

export const DatasetTypeOutputSchema = type({
  description: 'string',
  items: 'number.integer',
  name: 'string',
  self: 'string',
  status: "'ENABLED' | 'DISABLED'",
  type: "'ip' | 'domain'",
})
  .describe('The Status information')
  .configure({ ref: 'DatasetTypeOutput' })

export type DatasetTypeOutput = typeof DatasetTypeOutputSchema.infer

export const DatasetTypeCollectionOutputSchema = type({
  self: 'string',
  types: type(DatasetTypeOutputSchema).array(),
}).configure({ ref: 'DatasetTypeCollectionOutput' })

export type DatasetTypeCollectionOutput = typeof DatasetTypeCollectionOutputSchema.infer

export const DeviceOutputSchema = type({ code: 'string', description: 'string' }).configure({
  ref: 'DeviceOutput',
})

export type DeviceOutput = typeof DeviceOutputSchema.infer

export const FamilyOutputSchema = type({ code: 'string', description: 'string' }).configure({
  ref: 'FamilyOutput',
})

export type FamilyOutput = typeof FamilyOutputSchema.infer

export const GeoIPOutputSchema = type({
  accuracy_radius: 'number',
  asn_country_iso_code: 'string',
  city_geoname_code: 'number.integer',
  city_name: 'string',
  continent_code: 'string',
  country_iso_code: 'string',
  hostnames: 'string[]',
  latitude: 'number',
  longitude: 'number',
  postal_code: 'string',
  region_geoname_code: 'number.integer',
  region_name: 'string',
  'self?': 'string',
  time_zone: 'string',
}).configure({ ref: 'GeoIPOutput' })

export type GeoIPOutput = typeof GeoIPOutputSchema.infer

export const GeoIPCollectionOutputSchema = type({
  results: type(GeoIPOutputSchema).array(),
  self: 'string',
}).configure({ ref: 'GeoIPCollectionOutput' })

export type GeoIPCollectionOutput = typeof GeoIPCollectionOutputSchema.infer

export const ValidationErrorSchema = type({
  loc: type('string | number.integer').array(),
  msg: 'string',
  type: 'string',
}).configure({ ref: 'ValidationError' })

export type ValidationError = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({
  'detail?': type(ValidationErrorSchema).array(),
}).configure({ ref: 'HTTPValidationError' })

export type HTTPValidationError = typeof HTTPValidationErrorSchema.infer

export const IPAssessmentOutputSchema = type({
  allowlisted: 'string',
  asn: 'string',
  asn_prefix: 'string',
  datacenter: 'string',
  datacenter_prefix: 'string',
  datasets: 'string[]',
  denylisted: 'string',
  first_appearance: 'string[]',
  last_appearance: 'string[]',
  reason: 'string',
  risk: "'UNKNOWN' | 'LOW' | 'MEDIUM' | 'HIGH'",
  'score?': 'number.integer',
  'self?': 'string',
  sources: 'string[]',
}).configure({ ref: 'IPAssessmentOutput' })

export type IPAssessmentOutput = typeof IPAssessmentOutputSchema.infer

export const IPAssessmentCollectionOutputSchema = type({
  results: type(IPAssessmentOutputSchema).array(),
  self: 'string',
}).configure({ ref: 'IPAssessmentCollectionOutput' })

export type IPAssessmentCollectionOutput = typeof IPAssessmentCollectionOutputSchema.infer

export const IPListOutputSchema = type({
  dataset: 'string',
  expiry: 'number.integer',
  last_report: 'number.integer',
  protocol: "'ALL' | 'IPV4' | 'IPV6'",
  self: 'string',
  'tags?': type(type('string').and(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/)).array(),
  total_reports: 'number.integer',
}).configure({ ref: 'IPListOutput' })

export type IPListOutput = typeof IPListOutputSchema.infer

export const IPListCollectionOutputSchema = type({
  addresses: type(IPListOutputSchema).array(),
  self: 'string',
}).configure({ ref: 'IPListCollectionOutput' })

export type IPListCollectionOutput = typeof IPListCollectionOutputSchema.infer

export const IPLogOutputSchema = type({
  action: "'ADD' | 'DELETE'",
  'cidr?': 'string',
  dataset: 'string',
  lapse: "'1H' | '6H' | '12H' | '1D' | '7D' | '30D' | '90D' | '180D' | '365D'",
  risk: "'UNKNOWN' | 'LOW' | 'MEDIUM' | 'HIGH'",
  'score?': 'number.integer',
  'self?': 'string',
  source: 'string',
  timestamp: 'number.integer',
  debug: 'unknown',
}).configure({ ref: 'IPLogOutput' })

export type IPLogOutput = typeof IPLogOutputSchema.infer

export const IPLogCollectionOutputSchema = type({
  logs: type(IPLogOutputSchema).array(),
  'self?': 'string',
  debug: 'unknown',
}).configure({ ref: 'IPLogCollectionOutput' })

export type IPLogCollectionOutput = typeof IPLogCollectionOutputSchema.infer

export const OSOutputSchema = type({
  code: 'string',
  description: 'string',
  family: 'string',
  vendor: 'string',
}).configure({ ref: 'OSOutput' })

export type OSOutput = typeof OSOutputSchema.infer

export const OriginAddressStatusOutputSchema = type({
  address: 'string',
  'created_at?': 'number.integer',
  'expiry?': 'number.integer',
  'log_id?': 'string',
  status: 'string',
  'updated_at?': 'number.integer',
}).configure({ ref: 'OriginAddressStatusOutput' })

export type OriginAddressStatusOutput = typeof OriginAddressStatusOutputSchema.infer

export const OriginAddressStatusCollectionOutputSchema = type({
  addresses: type(OriginAddressStatusOutputSchema).array(),
  page: 'number.integer',
  page_size: 'number.integer',
  self: 'string',
}).configure({ ref: 'OriginAddressStatusCollectionOutput' })

export type OriginAddressStatusCollectionOutput =
  typeof OriginAddressStatusCollectionOutputSchema.infer

export const OriginClientAnalysisOutputSchema = type({
  client_browser: 'number.integer',
  client_crawler: 'number.integer',
  client_email: 'number.integer',
  client_library: 'number.integer',
  client_mobile_browser: 'number.integer',
  client_multimedia_player: 'number.integer',
  client_offline_browser: 'number.integer',
  client_total: 'number.integer',
  client_ua_anonymizer: 'number.integer',
  client_unrecognized: 'number.integer',
  client_validator: 'number.integer',
  client_wap_browser: 'number.integer',
  crawler_feed_fetcher: 'number.integer',
  crawler_link_checker: 'number.integer',
  crawler_marketing: 'number.integer',
  crawler_screenshot_creator: 'number.integer',
  crawler_search_engine_bot: 'number.integer',
  crawler_site_monitor: 'number.integer',
  crawler_speed_tester: 'number.integer',
  crawler_tool: 'number.integer',
  crawler_total: 'number.integer',
  crawler_uncategorised: 'number.integer',
  crawler_unrecognized: 'number.integer',
  crawler_virus_scanner: 'number.integer',
  crawler_vulnerability_scanner: 'number.integer',
  crawler_web_scraper: 'number.integer',
  timestamp: 'number.integer',
  total: 'number.integer',
}).configure({ ref: 'OriginClientAnalysisOutput' })

export type OriginClientAnalysisOutput = typeof OriginClientAnalysisOutputSchema.infer

export const OriginClientAnalysisCollectionOutputSchema = type({
  data: type(OriginClientAnalysisOutputSchema).array(),
  from_timestamp: 'number.integer',
  interval: 'string',
  self: 'string',
  to_timestamp: 'number.integer',
}).configure({ ref: 'OriginClientAnalysisCollectionOutput' })

export type OriginClientAnalysisCollectionOutput =
  typeof OriginClientAnalysisCollectionOutputSchema.infer

export const OriginOutputSchema = type({
  actions: 'string',
  addresses: 'string',
  config: type({}),
  cookies: 'string',
  created_at: 'number.integer',
  logs: 'string',
  origin: 'string',
  scripts: 'string',
  self: 'string',
  status: "'ENABLED' | 'DISABLED'",
  token: 'string',
  updated_at: 'number.integer',
}).configure({ ref: 'OriginOutput' })

export type OriginOutput = typeof OriginOutputSchema.infer

export const OriginCollectionOutputSchema = type({
  origins: type(OriginOutputSchema).array(),
  self: 'string',
}).configure({ ref: 'OriginCollectionOutput' })

export type OriginCollectionOutput = typeof OriginCollectionOutputSchema.infer

export const OriginCookieIdStatusOutputSchema = type({
  cookie_id: 'string',
  'created_at?': 'number.integer',
  'expiry?': 'number.integer',
  'log_id?': 'string',
  status: 'string',
  'updated_at?': 'number.integer',
}).configure({ ref: 'OriginCookieIdStatusOutput' })

export type OriginCookieIdStatusOutput = typeof OriginCookieIdStatusOutputSchema.infer

export const OriginCookieIdStatusCollectionOutputSchema = type({
  cookie_ids: type(OriginCookieIdStatusOutputSchema).array(),
  page: 'number.integer',
  page_size: 'number.integer',
  self: 'string',
}).configure({ ref: 'OriginCookieIdStatusCollectionOutput' })

export type OriginCookieIdStatusCollectionOutput =
  typeof OriginCookieIdStatusCollectionOutputSchema.infer

export const OriginScriptsOutputSchema = type({ detection: 'string', self: 'string' }).configure({
  ref: 'OriginScriptsOutput',
})

export type OriginScriptsOutput = typeof OriginScriptsOutputSchema.infer

export const OriginStatusDetailsOutputSchema = type({
  cardinality: 'number.integer',
  description: 'string',
  self: 'string',
  status: 'string',
}).configure({ ref: 'OriginStatusDetailsOutput' })

export type OriginStatusDetailsOutput = typeof OriginStatusDetailsOutputSchema.infer

export const OriginStatusDetailsCollectionOutputSchema = type({
  list: type(OriginStatusDetailsOutputSchema).array(),
  self: 'string',
}).configure({ ref: 'OriginStatusDetailsCollectionOutput' })

export type OriginStatusDetailsCollectionOutput =
  typeof OriginStatusDetailsCollectionOutputSchema.infer

export const OriginStatusOutputSchema = type({
  'address?': OriginAddressStatusOutputSchema,
  'cookie_id?': OriginCookieIdStatusOutputSchema,
  self: 'string',
}).configure({ ref: 'OriginStatusOutput' })

export type OriginStatusOutput = typeof OriginStatusOutputSchema.infer

export const OriginTokenOutputSchema = type({
  created_at: 'number.integer',
  origin: 'string',
  region_id: 'string',
  self: 'string',
  status: "'ENABLED' | 'DISABLED'",
  updated_at: 'number.integer',
}).configure({ ref: 'OriginTokenOutput' })

export type OriginTokenOutput = typeof OriginTokenOutputSchema.infer

export const OriginTokenCollectionOutputSchema = type({
  self: 'string',
  tokens: type(OriginTokenOutputSchema).array(),
}).configure({ ref: 'OriginTokenCollectionOutput' })

export type OriginTokenCollectionOutput = typeof OriginTokenCollectionOutputSchema.infer

export const OriginTokenInputSchema = type({ origin: 'string' }).configure({
  ref: 'OriginTokenInput',
})

export type OriginTokenInput = typeof OriginTokenInputSchema.infer

export const OriginTrafficAnalysisOutputSchema = type({
  asn_risky: 'number.integer',
  bots: 'number.integer',
  datacenters: 'number.integer',
  denylists: 'number.integer',
  network_country_mismatches: 'number.integer',
  score_high: 'number.integer',
  timestamp: 'number.integer',
  total: 'number.integer',
  webdrivers: 'number.integer',
}).configure({ ref: 'OriginTrafficAnalysisOutput' })

export type OriginTrafficAnalysisOutput = typeof OriginTrafficAnalysisOutputSchema.infer

export const OriginTrafficAnalysisCollectionOutputSchema = type({
  data: type(OriginTrafficAnalysisOutputSchema).array(),
  from_timestamp: 'number.integer',
  interval: 'string',
  self: 'string',
  to_timestamp: 'number.integer',
}).configure({ ref: 'OriginTrafficAnalysisCollectionOutput' })

export type OriginTrafficAnalysisCollectionOutput =
  typeof OriginTrafficAnalysisCollectionOutputSchema.infer

export const PrivateAclGroupListOutputSchema = type({
  content: 'string',
  created_at: 'number.integer',
  description: 'string',
  list_type: "'UNKNOWN' | 'ALLOW' | 'DENY'",
  name: 'string',
  'origins?': AclGroupOriginCollectionOutputSchema,
  resource_type: "'UNKNOWN' | 'CIDR' | 'COUNTRY' | 'CONTINENT' | 'AS' | 'DATACENTER' | 'USERAGENT'",
  self: 'string',
  tags: type(type('string').and(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/)).array(),
  'ttl?': 'number.integer',
  updated_at: 'number.integer',
}).configure({ ref: 'PrivateAclGroupListOutput' })

export type PrivateAclGroupListOutput = typeof PrivateAclGroupListOutputSchema.infer

export const PrivateAclGroupListCollectionOutputSchema = type({
  lists: type(PrivateAclGroupListOutputSchema).array(),
  self: 'string',
}).configure({ ref: 'PrivateAclGroupListCollectionOutput' })

export type PrivateAclGroupListCollectionOutput =
  typeof PrivateAclGroupListCollectionOutputSchema.infer

export const PrivateAclListCollectionOutputSchema = type({
  'asns?': 'number.integer[]',
  'cidrs?': type('string | string').array(),
  'continents?': type("'AF' | 'AN' | 'AS' | 'EU' | 'NA' | 'OC' | 'SA'").array(),
  'countries?': type(
    type.enumerated(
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
    ),
  ).array(),
  'datacenters?': 'string[]',
  self: 'string',
  'user_agents?': 'string[]',
}).configure({ ref: 'PrivateAclListCollectionOutput' })

export type PrivateAclListCollectionOutput = typeof PrivateAclListCollectionOutputSchema.infer

export const PublicAclGroupListOutputSchema = type({
  created_at: 'number.integer',
  description: 'string',
  list_type: "'UNKNOWN' | 'ALLOW' | 'DENY'",
  name: 'string',
  'origins?': AclGroupOriginCollectionOutputSchema,
  resource_type: "'UNKNOWN' | 'CIDR' | 'COUNTRY' | 'CONTINENT' | 'AS' | 'DATACENTER' | 'USERAGENT'",
  self: 'string',
  'status?': "'INACTIVE' | 'ACTIVE' | 'EXPIRED'",
  tags: type(type('string').and(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/)).array(),
  'ttl?': 'number.integer',
  updated_at: 'number.integer',
}).configure({ ref: 'PublicAclGroupListOutput' })

export type PublicAclGroupListOutput = typeof PublicAclGroupListOutputSchema.infer

export const PublicAclGroupListCollectionOutputSchema = type({
  lists: type(PublicAclGroupListOutputSchema).array(),
  self: 'string',
}).configure({ ref: 'PublicAclGroupListCollectionOutput' })

export type PublicAclGroupListCollectionOutput =
  typeof PublicAclGroupListCollectionOutputSchema.infer

export const V1ModelsSourceSourceOutputSchema = type({
  dataset: 'string',
  description: 'string',
  maximum_risk: "'UNKNOWN' | 'LOW' | 'MEDIUM' | 'HIGH'",
  maximum_score: 'number.integer',
  minimum_risk: "'UNKNOWN' | 'LOW' | 'MEDIUM' | 'HIGH'",
  minimum_score: 'number.integer',
  name: 'string',
  refresh: "'1H' | '6H' | '12H' | '1D' | '7D' | '30D' | '90D' | '180D' | '365D'",
  self: 'string',
  source: 'string',
  time_ranges: 'string[]',
  updated_at: 'number.integer',
  url: 'string',
}).configure({ ref: 'v1__models__source__SourceOutput' })

export type V1ModelsSourceSourceOutput = typeof V1ModelsSourceSourceOutputSchema.infer

export const SourceCollectionOutputSchema = type({
  self: 'string',
  sources: type(V1ModelsSourceSourceOutputSchema).array(),
}).configure({ ref: 'SourceCollectionOutput' })

export type SourceCollectionOutput = typeof SourceCollectionOutputSchema.infer

export const SourceTimeRangeOutputSchema = type({
  items: 'number.integer',
  lapse: "'1H' | '6H' | '12H' | '1D' | '7D' | '30D' | '90D' | '180D' | '365D'",
  risk: "'UNKNOWN' | 'LOW' | 'MEDIUM' | 'HIGH'",
  score: 'number.integer',
  self: 'string',
  source: 'string',
  updated_at: 'number.integer',
}).configure({ ref: 'SourceTimeRangeOutput' })

export type SourceTimeRangeOutput = typeof SourceTimeRangeOutputSchema.infer

export const TokenOutputSchema = type({
  created_at: 'number.integer',
  last_minute_bucket_init_value: 'number.integer',
  last_minute_bucket_refill_ratio: 'number.integer',
  last_minute_bucket_refresh: 'number.integer',
  last_minute_bucket_value: 'number.integer',
  last_month_bucket_init_value: 'number.integer',
  last_month_bucket_refresh: 'number.integer',
  last_month_bucket_value: 'number.integer',
  region_id: 'string',
  self: 'string',
  status: "'ENABLED' | 'DISABLED'",
  updated_at: 'number.integer',
}).configure({ ref: 'TokenOutput' })

export type TokenOutput = typeof TokenOutputSchema.infer

export const TypeOutputSchema = type({
  code: 'string',
  description: 'string',
  type: "'INTERACTIVE' | 'CRAWLER' | 'UNKNOWN'",
}).configure({ ref: 'TypeOutput' })

export type TypeOutput = typeof TypeOutputSchema.infer

export const UAOutputSchema = type({
  agent: 'string',
  classification: "'CRAWLER' | 'CLIENT' | 'UNKNOWN'",
  device: 'string',
  engine: 'string',
  family: 'string',
  frequent: "'COMMON' | 'RARE' | 'VERY_RARE' | 'UNKNOWN'",
  latest: 'string',
  os: 'string',
  'self?': 'string',
  string: 'string',
  type: 'string',
  vendor: 'string',
  version: 'string',
}).configure({ ref: 'UAOutput' })

export type UAOutput = typeof UAOutputSchema.infer

export const UACollectionOutputSchema = type({
  results: type(UAOutputSchema).array(),
  self: 'string',
}).configure({ ref: 'UACollectionOutput' })

export type UACollectionOutput = typeof UACollectionOutputSchema.infer

export const VendorOutputSchema = type({ code: 'string', description: 'string' }).configure({
  ref: 'VendorOutput',
})

export type VendorOutput = typeof VendorOutputSchema.infer

export const HTTPBearerSecurityScheme = { scheme: 'bearer', type: 'http' }
