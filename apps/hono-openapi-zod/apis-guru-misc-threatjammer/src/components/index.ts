import * as z from 'zod'

export const AclGroupOriginOutputSchema = z
  .object({
    created_at: z.int(),
    origin: z.string(),
    self: z.string(),
    status: z.enum(['INACTIVE', 'ACTIVE', 'EXPIRED']),
    updated_at: z.int(),
  })
  .meta({ ref: 'AclGroupOriginOutput' })

export type AclGroupOriginOutput = z.infer<typeof AclGroupOriginOutputSchema>

export const AclGroupOriginCollectionOutputSchema = z
  .object({ lists: z.array(AclGroupOriginOutputSchema), self: z.string() })
  .meta({ ref: 'AclGroupOriginCollectionOutput' })

export type AclGroupOriginCollectionOutput = z.infer<typeof AclGroupOriginCollectionOutputSchema>

export const AclListCollectionOutputSchema = z
  .object({
    asns: z.array(z.string()).default([]).exactOptional(),
    cidrs: z.array(z.string()).default([]).exactOptional(),
    continents: z.array(z.string()).default([]).exactOptional(),
    countries: z.array(z.string()).default([]).exactOptional(),
    datacenters: z.array(z.string()).default([]).exactOptional(),
    reported: z.array(z.string()).exactOptional(),
    self: z.string(),
  })
  .meta({ ref: 'AclListCollectionOutput' })

export type AclListCollectionOutput = z.infer<typeof AclListCollectionOutputSchema>

export const V1ModelsTokenSourceOutputSchema = z
  .object({
    address: z.string(),
    body: z.string(),
    method: z.string(),
    status_code: z.int(),
    ua_string: z.string(),
    uri: z.string(),
  })
  .meta({ ref: 'v1__models__token__SourceOutput' })

export type V1ModelsTokenSourceOutput = z.infer<typeof V1ModelsTokenSourceOutputSchema>

export const ActivityOutputSchema = z
  .object({
    created_at: z.int(),
    data: z.object({}),
    description: z.string(),
    event: z.string(),
    self: z.string(),
    source: V1ModelsTokenSourceOutputSchema,
  })
  .meta({ ref: 'ActivityOutput' })

export type ActivityOutput = z.infer<typeof ActivityOutputSchema>

export const ActivityCollectionOutputSchema = z
  .object({
    activities: z.array(ActivityOutputSchema),
    page: z.int(),
    page_size: z.int(),
    self: z.string(),
  })
  .meta({ ref: 'ActivityCollectionOutput' })

export type ActivityCollectionOutput = z.infer<typeof ActivityCollectionOutputSchema>

export const AutonomousSystemOutputSchema = z
  .object({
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
  .meta({ ref: 'AutonomousSystemOutput' })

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
  .meta({ ref: 'AutonomousSystemPrefixOutput' })

export type AutonomousSystemPrefixOutput = z.infer<typeof AutonomousSystemPrefixOutputSchema>

export const AutonomousSystemPrefixesOutputSchema = z
  .object({
    asn: z.string().exactOptional(),
    prefixes_v4: z.array(AutonomousSystemPrefixOutputSchema),
    prefixes_v6: z.array(AutonomousSystemPrefixOutputSchema),
    self: z.string(),
  })
  .meta({ ref: 'AutonomousSystemPrefixesOutput' })

export type AutonomousSystemPrefixesOutput = z.infer<typeof AutonomousSystemPrefixesOutputSchema>

export const AutonomousSystemRegistryOutputSchema = z
  .object({ code: z.string(), name: z.string(), self: z.string() })
  .meta({ description: 'The Registry information' })
  .meta({ ref: 'AutonomousSystemRegistryOutput' })

export type AutonomousSystemRegistryOutput = z.infer<typeof AutonomousSystemRegistryOutputSchema>

export const AutonomousSystemStatusOutputSchema = z
  .object({ code: z.string(), name: z.string(), self: z.string() })
  .meta({ description: 'The Status information' })
  .meta({ ref: 'AutonomousSystemStatusOutput' })

export type AutonomousSystemStatusOutput = z.infer<typeof AutonomousSystemStatusOutputSchema>

export const BodyAssessIpSetCsvV1AssessIpCsvPostSchema = z
  .object({ csv_file: z.file().meta({ description: 'The CSV file with the IP addresses' }) })
  .meta({ ref: 'Body_assess_ip_set_csv_v1_assess_ip_csv_post' })

export type BodyAssessIpSetCsvV1AssessIpCsvPost = z.infer<
  typeof BodyAssessIpSetCsvV1AssessIpCsvPostSchema
>

export const BodyAssessIpSetCsvV1GeoCsvPostSchema = z
  .object({ csv_file: z.file().meta({ description: 'The CSV file with the IP addresses' }) })
  .meta({ ref: 'Body_assess_ip_set_csv_v1_geo_csv_post' })

export type BodyAssessIpSetCsvV1GeoCsvPost = z.infer<typeof BodyAssessIpSetCsvV1GeoCsvPostSchema>

export const BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPutSchema = z
  .object({
    status: z
      .enum(['ACTIVE', 'INACTIVE'])
      .meta({ description: 'The status of the list. ACTIVE or INACTIVE' }),
  })
  .meta({ ref: 'Body_change_status_of_the_allowlist_v1_allowlist_public__allowlist_id__put' })

export type BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPut = z.infer<
  typeof BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPutSchema
>

export const BodyChangeStatusOfTheDenylistV1DenylistPublicDenylistIdPutSchema = z
  .object({
    status: z
      .enum(['ACTIVE', 'INACTIVE'])
      .meta({ description: 'The status of the list. ACTIVE or INACTIVE' }),
  })
  .meta({ ref: 'Body_change_status_of_the_denylist_v1_denylist_public__denylist_id__put' })

export type BodyChangeStatusOfTheDenylistV1DenylistPublicDenylistIdPut = z.infer<
  typeof BodyChangeStatusOfTheDenylistV1DenylistPublicDenylistIdPutSchema
>

export const BodyChangeStatusOfTheOriginAllowlistV1AllowlistPrivateAllowlistIdOriginPutSchema = z
  .object({
    origin: z
      .url()
      .min(1)
      .max(2083)
      .meta({ description: 'The protocol and domain of the origin to change the status' }),
    status: z
      .enum(['ACTIVE', 'INACTIVE', 'DELETED'])
      .meta({ description: 'The status of the list. ACTIVE, INACTIVE, DELETED' }),
  })
  .meta({
    ref: 'Body_change_status_of_the_origin_allowlist_v1_allowlist_private__allowlist_id__origin_put',
  })

export type BodyChangeStatusOfTheOriginAllowlistV1AllowlistPrivateAllowlistIdOriginPut = z.infer<
  typeof BodyChangeStatusOfTheOriginAllowlistV1AllowlistPrivateAllowlistIdOriginPutSchema
>

export const BodyChangeStatusOfTheOriginAllowlistV1AllowlistPublicAllowlistIdOriginPutSchema = z
  .object({
    origin: z
      .url()
      .min(1)
      .max(2083)
      .meta({ description: 'The protocol and domain of the origin to change the status' }),
    status: z
      .enum(['ACTIVE', 'INACTIVE', 'DELETED'])
      .meta({ description: 'The status of the list. ACTIVE, INACTIVE, DELETED' }),
  })
  .meta({
    ref: 'Body_change_status_of_the_origin_allowlist_v1_allowlist_public__allowlist_id__origin_put',
  })

export type BodyChangeStatusOfTheOriginAllowlistV1AllowlistPublicAllowlistIdOriginPut = z.infer<
  typeof BodyChangeStatusOfTheOriginAllowlistV1AllowlistPublicAllowlistIdOriginPutSchema
>

export const BodyChangeStatusOfTheOriginDenylistV1DenylistPrivateDenylistIdOriginPutSchema = z
  .object({
    origin: z
      .url()
      .min(1)
      .max(2083)
      .meta({ description: 'The protocol and domain of the origin to change the status' }),
    status: z
      .enum(['ACTIVE', 'INACTIVE', 'DELETED'])
      .meta({ description: 'The status of the list. ACTIVE, INACTIVE, DELETED' }),
  })
  .meta({
    ref: 'Body_change_status_of_the_origin_denylist_v1_denylist_private__denylist_id__origin_put',
  })

export type BodyChangeStatusOfTheOriginDenylistV1DenylistPrivateDenylistIdOriginPut = z.infer<
  typeof BodyChangeStatusOfTheOriginDenylistV1DenylistPrivateDenylistIdOriginPutSchema
>

export const BodyChangeStatusOfTheOriginDenylistV1DenylistPublicDenylistIdOriginPutSchema = z
  .object({
    origin: z
      .url()
      .min(1)
      .max(2083)
      .meta({ description: 'The protocol and domain of the origin to change the status' }),
    status: z
      .enum(['ACTIVE', 'INACTIVE', 'DELETED'])
      .meta({ description: 'The status of the list. ACTIVE, INACTIVE, DELETED' }),
  })
  .meta({
    ref: 'Body_change_status_of_the_origin_denylist_v1_denylist_public__denylist_id__origin_put',
  })

export type BodyChangeStatusOfTheOriginDenylistV1DenylistPublicDenylistIdOriginPut = z.infer<
  typeof BodyChangeStatusOfTheOriginDenylistV1DenylistPublicDenylistIdOriginPutSchema
>

export const PrivateAclGroupListInputSchema = z
  .object({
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
  .meta({ ref: 'PrivateAclGroupListInput' })

export type PrivateAclGroupListInput = z.infer<typeof PrivateAclGroupListInputSchema>

export const BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePostSchema = z
  .object({
    payload: PrivateAclGroupListInputSchema.meta({
      description: 'The information needed to create a new allowlist',
    }),
  })
  .meta({ ref: 'Body_create_private_allowlist_of_the_user_v1_allowlist_private_post' })

export type BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePost = z.infer<
  typeof BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePostSchema
>

export const BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePostSchema = z
  .object({
    payload: PrivateAclGroupListInputSchema.meta({
      description: 'The information needed to create a new denylist',
    }),
  })
  .meta({ ref: 'Body_create_private_denylist_of_the_user_v1_denylist_private_post' })

export type BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePost = z.infer<
  typeof BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePostSchema
>

export const BodyDeleteTokenV1OriginTokenDeleteSchema = z
  .object({ origin_token_id: z.string() })
  .meta({ ref: 'Body_delete_token_v1_origin_token_delete' })

export type BodyDeleteTokenV1OriginTokenDelete = z.infer<
  typeof BodyDeleteTokenV1OriginTokenDeleteSchema
>

export const BodyDisableOriginTokenV1OriginTokenDisablePutSchema = z
  .object({ origin_token_id: z.string() })
  .meta({ ref: 'Body_disable_origin_token_v1_origin_token_disable_put' })

export type BodyDisableOriginTokenV1OriginTokenDisablePut = z.infer<
  typeof BodyDisableOriginTokenV1OriginTokenDisablePutSchema
>

export const BodyEnableOriginTokenV1OriginTokenEnablePutSchema = z
  .object({ origin_token_id: z.string() })
  .meta({ ref: 'Body_enable_origin_token_v1_origin_token_enable_put' })

export type BodyEnableOriginTokenV1OriginTokenEnablePut = z.infer<
  typeof BodyEnableOriginTokenV1OriginTokenEnablePutSchema
>

export const BodyParseUserAgentsCsvV1UaCsvPostSchema = z
  .object({
    csv_file: z.file().meta({ description: 'The CSV file with the User Agents to parse' }),
  })
  .meta({ ref: 'Body_parse_user_agents_csv_v1_ua_csv_post' })

export type BodyParseUserAgentsCsvV1UaCsvPost = z.infer<
  typeof BodyParseUserAgentsCsvV1UaCsvPostSchema
>

export const BodyQueryAsnPrefixInformationV1AsnPrefixPostSchema = z
  .object({ prefix: z.string() })
  .meta({ ref: 'Body_query_asn_prefix_information_v1_asn_prefix_post' })

export type BodyQueryAsnPrefixInformationV1AsnPrefixPost = z.infer<
  typeof BodyQueryAsnPrefixInformationV1AsnPrefixPostSchema
>

export const BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPostSchema = z
  .object({ prefix: z.string() })
  .meta({ ref: 'Body_query_datacenter_prefix_information_v1_datacenter_prefix_post' })

export type BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPost = z.infer<
  typeof BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPostSchema
>

export const BodyQueryOriginStatusV1OriginStatusPostSchema = z
  .object({
    address: z
      .union([z.ipv4(), z.ipv6()])
      .meta({ description: 'The IP address to query the status' })
      .exactOptional(),
    cookie_id: z.uuid().meta({ description: 'The cookie id to query the status' }).exactOptional(),
  })
  .meta({ ref: 'Body_query_origin_status_v1_origin_status_post' })

export type BodyQueryOriginStatusV1OriginStatusPost = z.infer<
  typeof BodyQueryOriginStatusV1OriginStatusPostSchema
>

export const BodyQueryOriginTokenInfoV1OriginTokenPostSchema = z
  .object({ origin_token_id: z.string() })
  .meta({ ref: 'Body_query_origin_token_info_v1_origin_token_post' })

export type BodyQueryOriginTokenInfoV1OriginTokenPost = z.infer<
  typeof BodyQueryOriginTokenInfoV1OriginTokenPostSchema
>

export const BodyUpdateConfigurationOriginV1OriginPutSchema = z
  .object({
    config: z
      .object({})
      .meta({ description: 'The configuration information to store in the origin.' })
      .exactOptional(),
    origin: z.string().meta({ description: 'The origin site to modify the configruation' }),
  })
  .meta({ ref: 'Body_update_configuration_origin_v1_origin_put' })

export type BodyUpdateConfigurationOriginV1OriginPut = z.infer<
  typeof BodyUpdateConfigurationOriginV1OriginPutSchema
>

export const BodyUpdatePrivateAllowlistOfTheUserV1AllowlistPrivateAllowlistIdPutSchema = z
  .object({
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
      .meta({
        description: 'Optional. The Time To Live (TTL) of a resource in the list in seconds.',
      })
      .exactOptional(),
  })
  .meta({
    ref: 'Body_update_private_allowlist_of_the_user_v1_allowlist_private__allowlist_id__put',
  })

export type BodyUpdatePrivateAllowlistOfTheUserV1AllowlistPrivateAllowlistIdPut = z.infer<
  typeof BodyUpdatePrivateAllowlistOfTheUserV1AllowlistPrivateAllowlistIdPutSchema
>

export const BodyUpdatePrivateContentOfTheAllowlistOfTheUserV1AllowlistPrivateAllowlistIdContentPutSchema =
  z
    .object({
      append: z
        .array(z.string())
        .meta({ description: 'The name of the resources to append to the allowlist' })
        .exactOptional(),
      remove: z
        .array(z.string())
        .meta({ description: 'The name of the resources to remove from the allowlist' })
        .exactOptional(),
    })
    .meta({
      ref: 'Body_update_private_content_of_the_allowlist_of_the_user_v1_allowlist_private__allowlist_id__content_put',
    })

export type BodyUpdatePrivateContentOfTheAllowlistOfTheUserV1AllowlistPrivateAllowlistIdContentPut =
  z.infer<
    typeof BodyUpdatePrivateContentOfTheAllowlistOfTheUserV1AllowlistPrivateAllowlistIdContentPutSchema
  >

export const BodyUpdatePrivateContentOfTheDenylistOfTheUserV1DenylistPrivateDenylistIdContentPutSchema =
  z
    .object({
      append: z
        .array(z.string())
        .meta({ description: 'The name of the resources to append to the denylist' })
        .exactOptional(),
      remove: z
        .array(z.string())
        .meta({ description: 'The name of the resources to remove from the denylist' })
        .exactOptional(),
    })
    .meta({
      ref: 'Body_update_private_content_of_the_denylist_of_the_user_v1_denylist_private__denylist_id__content_put',
    })

export type BodyUpdatePrivateContentOfTheDenylistOfTheUserV1DenylistPrivateDenylistIdContentPut =
  z.infer<
    typeof BodyUpdatePrivateContentOfTheDenylistOfTheUserV1DenylistPrivateDenylistIdContentPutSchema
  >

export const BodyUpdatePrivateDenylistOfTheUserV1DenylistPrivateDenylistIdPutSchema = z
  .object({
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
      .meta({
        description: 'Optional. The Time To Live (TTL) of a resource in the list in seconds.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Body_update_private_denylist_of_the_user_v1_denylist_private__denylist_id__put' })

export type BodyUpdatePrivateDenylistOfTheUserV1DenylistPrivateDenylistIdPut = z.infer<
  typeof BodyUpdatePrivateDenylistOfTheUserV1DenylistPrivateDenylistIdPutSchema
>

export const DatacenterOutputSchema = z
  .object({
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
  .meta({ ref: 'DatacenterOutput' })

export type DatacenterOutput = z.infer<typeof DatacenterOutputSchema>

export const DatacenterPrefixOutputSchema = z
  .object({
    datacenter: z.string(),
    ip_abuse_total: z.int().default(0).exactOptional(),
    max_score: z.int().default(0).exactOptional(),
    min_score: z.int().default(0).exactOptional(),
    risk: z.enum(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH']).exactOptional(),
    score: z.int().exactOptional(),
    self: z.string().exactOptional(),
  })
  .meta({ ref: 'DatacenterPrefixOutput' })

export type DatacenterPrefixOutput = z.infer<typeof DatacenterPrefixOutputSchema>

export const DatacenterPrefixesOutputSchema = z
  .object({
    prefixes_v4: z.array(DatacenterPrefixOutputSchema),
    prefixes_v6: z.array(DatacenterPrefixOutputSchema),
    self: z.string(),
  })
  .meta({ ref: 'DatacenterPrefixesOutput' })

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
  .meta({ ref: 'DatasetTypeOutput' })

export type DatasetTypeOutput = z.infer<typeof DatasetTypeOutputSchema>

export const DatasetTypeCollectionOutputSchema = z
  .object({ self: z.string(), types: z.array(DatasetTypeOutputSchema) })
  .meta({ ref: 'DatasetTypeCollectionOutput' })

export type DatasetTypeCollectionOutput = z.infer<typeof DatasetTypeCollectionOutputSchema>

export const DeviceOutputSchema = z
  .object({ code: z.string(), description: z.string() })
  .meta({ ref: 'DeviceOutput' })

export type DeviceOutput = z.infer<typeof DeviceOutputSchema>

export const FamilyOutputSchema = z
  .object({ code: z.string(), description: z.string() })
  .meta({ ref: 'FamilyOutput' })

export type FamilyOutput = z.infer<typeof FamilyOutputSchema>

export const GeoIPOutputSchema = z
  .object({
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
  .meta({ ref: 'GeoIPOutput' })

export type GeoIPOutput = z.infer<typeof GeoIPOutputSchema>

export const GeoIPCollectionOutputSchema = z
  .object({ results: z.array(GeoIPOutputSchema), self: z.string() })
  .meta({ ref: 'GeoIPCollectionOutput' })

export type GeoIPCollectionOutput = z.infer<typeof GeoIPCollectionOutputSchema>

export const ValidationErrorSchema = z
  .object({ loc: z.array(z.union([z.string(), z.int()])), msg: z.string(), type: z.string() })
  .meta({ ref: 'ValidationError' })

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = z
  .object({ detail: z.array(ValidationErrorSchema).exactOptional() })
  .meta({ ref: 'HTTPValidationError' })

export type HTTPValidationError = z.infer<typeof HTTPValidationErrorSchema>

export const IPAssessmentOutputSchema = z
  .object({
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
  .meta({ ref: 'IPAssessmentOutput' })

export type IPAssessmentOutput = z.infer<typeof IPAssessmentOutputSchema>

export const IPAssessmentCollectionOutputSchema = z
  .object({ results: z.array(IPAssessmentOutputSchema), self: z.string() })
  .meta({ ref: 'IPAssessmentCollectionOutput' })

export type IPAssessmentCollectionOutput = z.infer<typeof IPAssessmentCollectionOutputSchema>

export const IPListOutputSchema = z
  .object({
    dataset: z.string(),
    expiry: z.int(),
    last_report: z.int(),
    protocol: z.enum(['ALL', 'IPV4', 'IPV6']),
    self: z.string(),
    tags: z.array(z.string().regex(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/)).exactOptional(),
    total_reports: z.int(),
  })
  .meta({ ref: 'IPListOutput' })

export type IPListOutput = z.infer<typeof IPListOutputSchema>

export const IPListCollectionOutputSchema = z
  .object({ addresses: z.array(IPListOutputSchema), self: z.string() })
  .meta({ ref: 'IPListCollectionOutput' })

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
  .meta({ ref: 'IPLogOutput' })

export type IPLogOutput = z.infer<typeof IPLogOutputSchema>

export const IPLogCollectionOutputSchema = z
  .looseObject({ logs: z.array(IPLogOutputSchema), self: z.string().exactOptional() })
  .refine((val) => ['debug'].every((key) => key in val))
  .meta({ ref: 'IPLogCollectionOutput' })

export type IPLogCollectionOutput = z.infer<typeof IPLogCollectionOutputSchema>

export const OSOutputSchema = z
  .object({ code: z.string(), description: z.string(), family: z.string(), vendor: z.string() })
  .meta({ ref: 'OSOutput' })

export type OSOutput = z.infer<typeof OSOutputSchema>

export const OriginAddressStatusOutputSchema = z
  .object({
    address: z.string(),
    created_at: z.int().exactOptional(),
    expiry: z.int().exactOptional(),
    log_id: z.string().exactOptional(),
    status: z.string(),
    updated_at: z.int().exactOptional(),
  })
  .meta({ ref: 'OriginAddressStatusOutput' })

export type OriginAddressStatusOutput = z.infer<typeof OriginAddressStatusOutputSchema>

export const OriginAddressStatusCollectionOutputSchema = z
  .object({
    addresses: z.array(OriginAddressStatusOutputSchema),
    page: z.int(),
    page_size: z.int(),
    self: z.string(),
  })
  .meta({ ref: 'OriginAddressStatusCollectionOutput' })

export type OriginAddressStatusCollectionOutput = z.infer<
  typeof OriginAddressStatusCollectionOutputSchema
>

export const OriginClientAnalysisOutputSchema = z
  .object({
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
  .meta({ ref: 'OriginClientAnalysisOutput' })

export type OriginClientAnalysisOutput = z.infer<typeof OriginClientAnalysisOutputSchema>

export const OriginClientAnalysisCollectionOutputSchema = z
  .object({
    data: z.array(OriginClientAnalysisOutputSchema),
    from_timestamp: z.int(),
    interval: z.string(),
    self: z.string(),
    to_timestamp: z.int(),
  })
  .meta({ ref: 'OriginClientAnalysisCollectionOutput' })

export type OriginClientAnalysisCollectionOutput = z.infer<
  typeof OriginClientAnalysisCollectionOutputSchema
>

export const OriginOutputSchema = z
  .object({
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
  .meta({ ref: 'OriginOutput' })

export type OriginOutput = z.infer<typeof OriginOutputSchema>

export const OriginCollectionOutputSchema = z
  .object({ origins: z.array(OriginOutputSchema), self: z.string() })
  .meta({ ref: 'OriginCollectionOutput' })

export type OriginCollectionOutput = z.infer<typeof OriginCollectionOutputSchema>

export const OriginCookieIdStatusOutputSchema = z
  .object({
    cookie_id: z.string(),
    created_at: z.int().exactOptional(),
    expiry: z.int().exactOptional(),
    log_id: z.string().exactOptional(),
    status: z.string(),
    updated_at: z.int().exactOptional(),
  })
  .meta({ ref: 'OriginCookieIdStatusOutput' })

export type OriginCookieIdStatusOutput = z.infer<typeof OriginCookieIdStatusOutputSchema>

export const OriginCookieIdStatusCollectionOutputSchema = z
  .object({
    cookie_ids: z.array(OriginCookieIdStatusOutputSchema),
    page: z.int(),
    page_size: z.int(),
    self: z.string(),
  })
  .meta({ ref: 'OriginCookieIdStatusCollectionOutput' })

export type OriginCookieIdStatusCollectionOutput = z.infer<
  typeof OriginCookieIdStatusCollectionOutputSchema
>

export const OriginScriptsOutputSchema = z
  .object({ detection: z.string(), self: z.string() })
  .meta({ ref: 'OriginScriptsOutput' })

export type OriginScriptsOutput = z.infer<typeof OriginScriptsOutputSchema>

export const OriginStatusDetailsOutputSchema = z
  .object({ cardinality: z.int(), description: z.string(), self: z.string(), status: z.string() })
  .meta({ ref: 'OriginStatusDetailsOutput' })

export type OriginStatusDetailsOutput = z.infer<typeof OriginStatusDetailsOutputSchema>

export const OriginStatusDetailsCollectionOutputSchema = z
  .object({ list: z.array(OriginStatusDetailsOutputSchema), self: z.string() })
  .meta({ ref: 'OriginStatusDetailsCollectionOutput' })

export type OriginStatusDetailsCollectionOutput = z.infer<
  typeof OriginStatusDetailsCollectionOutputSchema
>

export const OriginStatusOutputSchema = z
  .object({
    address: OriginAddressStatusOutputSchema.exactOptional(),
    cookie_id: OriginCookieIdStatusOutputSchema.exactOptional(),
    self: z.string(),
  })
  .meta({ ref: 'OriginStatusOutput' })

export type OriginStatusOutput = z.infer<typeof OriginStatusOutputSchema>

export const OriginTokenOutputSchema = z
  .object({
    created_at: z.int(),
    origin: z.string(),
    region_id: z.string(),
    self: z.string(),
    status: z.enum(['ENABLED', 'DISABLED']),
    updated_at: z.int(),
  })
  .meta({ ref: 'OriginTokenOutput' })

export type OriginTokenOutput = z.infer<typeof OriginTokenOutputSchema>

export const OriginTokenCollectionOutputSchema = z
  .object({ self: z.string(), tokens: z.array(OriginTokenOutputSchema) })
  .meta({ ref: 'OriginTokenCollectionOutput' })

export type OriginTokenCollectionOutput = z.infer<typeof OriginTokenCollectionOutputSchema>

export const OriginTokenInputSchema = z
  .object({ origin: z.string() })
  .meta({ ref: 'OriginTokenInput' })

export type OriginTokenInput = z.infer<typeof OriginTokenInputSchema>

export const OriginTrafficAnalysisOutputSchema = z
  .object({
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
  .meta({ ref: 'OriginTrafficAnalysisOutput' })

export type OriginTrafficAnalysisOutput = z.infer<typeof OriginTrafficAnalysisOutputSchema>

export const OriginTrafficAnalysisCollectionOutputSchema = z
  .object({
    data: z.array(OriginTrafficAnalysisOutputSchema),
    from_timestamp: z.int(),
    interval: z.string(),
    self: z.string(),
    to_timestamp: z.int(),
  })
  .meta({ ref: 'OriginTrafficAnalysisCollectionOutput' })

export type OriginTrafficAnalysisCollectionOutput = z.infer<
  typeof OriginTrafficAnalysisCollectionOutputSchema
>

export const PrivateAclGroupListOutputSchema = z
  .object({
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
  .meta({ ref: 'PrivateAclGroupListOutput' })

export type PrivateAclGroupListOutput = z.infer<typeof PrivateAclGroupListOutputSchema>

export const PrivateAclGroupListCollectionOutputSchema = z
  .object({ lists: z.array(PrivateAclGroupListOutputSchema), self: z.string() })
  .meta({ ref: 'PrivateAclGroupListCollectionOutput' })

export type PrivateAclGroupListCollectionOutput = z.infer<
  typeof PrivateAclGroupListCollectionOutputSchema
>

export const PrivateAclListCollectionOutputSchema = z
  .object({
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
  .meta({ ref: 'PrivateAclListCollectionOutput' })

export type PrivateAclListCollectionOutput = z.infer<typeof PrivateAclListCollectionOutputSchema>

export const PublicAclGroupListOutputSchema = z
  .object({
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
  .meta({ ref: 'PublicAclGroupListOutput' })

export type PublicAclGroupListOutput = z.infer<typeof PublicAclGroupListOutputSchema>

export const PublicAclGroupListCollectionOutputSchema = z
  .object({ lists: z.array(PublicAclGroupListOutputSchema), self: z.string() })
  .meta({ ref: 'PublicAclGroupListCollectionOutput' })

export type PublicAclGroupListCollectionOutput = z.infer<
  typeof PublicAclGroupListCollectionOutputSchema
>

export const V1ModelsSourceSourceOutputSchema = z
  .object({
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
  .meta({ ref: 'v1__models__source__SourceOutput' })

export type V1ModelsSourceSourceOutput = z.infer<typeof V1ModelsSourceSourceOutputSchema>

export const SourceCollectionOutputSchema = z
  .object({ self: z.string(), sources: z.array(V1ModelsSourceSourceOutputSchema) })
  .meta({ ref: 'SourceCollectionOutput' })

export type SourceCollectionOutput = z.infer<typeof SourceCollectionOutputSchema>

export const SourceTimeRangeOutputSchema = z
  .object({
    items: z.int(),
    lapse: z.enum(['1H', '6H', '12H', '1D', '7D', '30D', '90D', '180D', '365D']),
    risk: z.enum(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH']),
    score: z.int(),
    self: z.string(),
    source: z.string(),
    updated_at: z.int(),
  })
  .meta({ ref: 'SourceTimeRangeOutput' })

export type SourceTimeRangeOutput = z.infer<typeof SourceTimeRangeOutputSchema>

export const TokenOutputSchema = z
  .object({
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
  .meta({ ref: 'TokenOutput' })

export type TokenOutput = z.infer<typeof TokenOutputSchema>

export const TypeOutputSchema = z
  .object({
    code: z.string(),
    description: z.string(),
    type: z.enum(['INTERACTIVE', 'CRAWLER', 'UNKNOWN']),
  })
  .meta({ ref: 'TypeOutput' })

export type TypeOutput = z.infer<typeof TypeOutputSchema>

export const UAOutputSchema = z
  .object({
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
  .meta({ ref: 'UAOutput' })

export type UAOutput = z.infer<typeof UAOutputSchema>

export const UACollectionOutputSchema = z
  .object({ results: z.array(UAOutputSchema), self: z.string() })
  .meta({ ref: 'UACollectionOutput' })

export type UACollectionOutput = z.infer<typeof UACollectionOutputSchema>

export const VendorOutputSchema = z
  .object({ code: z.string(), description: z.string() })
  .meta({ ref: 'VendorOutput' })

export type VendorOutput = z.infer<typeof VendorOutputSchema>

export const HTTPBearerSecurityScheme = { scheme: 'bearer', type: 'http' }
