import { Effect, Schema } from 'effect'

export const AclGroupOriginOutputSchema = Schema.Struct({
  created_at: Schema.Number.check(Schema.isInt()),
  origin: Schema.String,
  self: Schema.String,
  status: Schema.Literals(['INACTIVE', 'ACTIVE', 'EXPIRED']),
  updated_at: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'AclGroupOriginOutput' })

export type AclGroupOriginOutput = Schema.Schema.Type<typeof AclGroupOriginOutputSchema>

export const AclGroupOriginCollectionOutputSchema = Schema.Struct({
  lists: Schema.Array(AclGroupOriginOutputSchema),
  self: Schema.String,
}).annotate({ identifier: 'AclGroupOriginCollectionOutput' })

export type AclGroupOriginCollectionOutput = Schema.Schema.Type<
  typeof AclGroupOriginCollectionOutputSchema
>

export const AclListCollectionOutputSchema = Schema.Struct({
  asns: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  cidrs: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  continents: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  countries: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  datacenters: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  reported: Schema.optionalKey(Schema.Array(Schema.String)),
  self: Schema.String,
}).annotate({ identifier: 'AclListCollectionOutput' })

export type AclListCollectionOutput = Schema.Schema.Type<typeof AclListCollectionOutputSchema>

export const V1ModelsTokenSourceOutputSchema = Schema.Struct({
  address: Schema.String,
  body: Schema.String,
  method: Schema.String,
  status_code: Schema.Number.check(Schema.isInt()),
  ua_string: Schema.String,
  uri: Schema.String,
}).annotate({ identifier: 'v1__models__token__SourceOutput' })

export type V1ModelsTokenSourceOutput = Schema.Schema.Type<typeof V1ModelsTokenSourceOutputSchema>

export const ActivityOutputSchema = Schema.Struct({
  created_at: Schema.Number.check(Schema.isInt()),
  data: Schema.Struct({}),
  description: Schema.String,
  event: Schema.String,
  self: Schema.String,
  source: V1ModelsTokenSourceOutputSchema,
}).annotate({ identifier: 'ActivityOutput' })

export type ActivityOutput = Schema.Schema.Type<typeof ActivityOutputSchema>

export const ActivityCollectionOutputSchema = Schema.Struct({
  activities: Schema.Array(ActivityOutputSchema),
  page: Schema.Number.check(Schema.isInt()),
  page_size: Schema.Number.check(Schema.isInt()),
  self: Schema.String,
}).annotate({ identifier: 'ActivityCollectionOutput' })

export type ActivityCollectionOutput = Schema.Schema.Type<typeof ActivityCollectionOutputSchema>

export const AutonomousSystemOutputSchema = Schema.Struct({
  country_code: Schema.Literals([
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
  description: Schema.optionalKey(Schema.String),
  name: Schema.String,
  prefixes: Schema.String,
  registry: Schema.String,
  registry_date: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^(\d{4})(\d{2})(\d{2})$/)),
  ),
  risk: Schema.optionalKey(Schema.Literals(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH'])),
  score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  self: Schema.optionalKey(Schema.String),
  status: Schema.String,
}).annotate({ identifier: 'AutonomousSystemOutput' })

export type AutonomousSystemOutput = Schema.Schema.Type<typeof AutonomousSystemOutputSchema>

export const AutonomousSystemPrefixOutputSchema = Schema.Struct({
  asn: Schema.optionalKey(Schema.String),
  description: Schema.String,
  mantainer: Schema.String,
  object_type: Schema.String,
  registry_date: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^(\d{4})(\d{2})(\d{2})$/)),
  ),
  registry_status: Schema.optionalKey(Schema.String),
  risk: Schema.optionalKey(Schema.Literals(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH'])),
  score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  self: Schema.optionalKey(Schema.String),
})
  .annotate({
    description: 'AutonomousSystemPrefixResponse class to return the information to the user',
  })
  .annotate({ identifier: 'AutonomousSystemPrefixOutput' })

export type AutonomousSystemPrefixOutput = Schema.Schema.Type<
  typeof AutonomousSystemPrefixOutputSchema
>

export const AutonomousSystemPrefixesOutputSchema = Schema.Struct({
  asn: Schema.optionalKey(Schema.String),
  prefixes_v4: Schema.Array(AutonomousSystemPrefixOutputSchema),
  prefixes_v6: Schema.Array(AutonomousSystemPrefixOutputSchema),
  self: Schema.String,
}).annotate({ identifier: 'AutonomousSystemPrefixesOutput' })

export type AutonomousSystemPrefixesOutput = Schema.Schema.Type<
  typeof AutonomousSystemPrefixesOutputSchema
>

export const AutonomousSystemRegistryOutputSchema = Schema.Struct({
  code: Schema.String,
  name: Schema.String,
  self: Schema.String,
})
  .annotate({ description: 'The Registry information' })
  .annotate({ identifier: 'AutonomousSystemRegistryOutput' })

export type AutonomousSystemRegistryOutput = Schema.Schema.Type<
  typeof AutonomousSystemRegistryOutputSchema
>

export const AutonomousSystemStatusOutputSchema = Schema.Struct({
  code: Schema.String,
  name: Schema.String,
  self: Schema.String,
})
  .annotate({ description: 'The Status information' })
  .annotate({ identifier: 'AutonomousSystemStatusOutput' })

export type AutonomousSystemStatusOutput = Schema.Schema.Type<
  typeof AutonomousSystemStatusOutputSchema
>

export const BodyAssessIpSetCsvV1AssessIpCsvPostSchema = Schema.Struct({
  csv_file: Schema.instanceOf(File).annotate({ description: 'The CSV file with the IP addresses' }),
}).annotate({ identifier: 'Body_assess_ip_set_csv_v1_assess_ip_csv_post' })

export type BodyAssessIpSetCsvV1AssessIpCsvPost = Schema.Schema.Type<
  typeof BodyAssessIpSetCsvV1AssessIpCsvPostSchema
>

export const BodyAssessIpSetCsvV1GeoCsvPostSchema = Schema.Struct({
  csv_file: Schema.instanceOf(File).annotate({ description: 'The CSV file with the IP addresses' }),
}).annotate({ identifier: 'Body_assess_ip_set_csv_v1_geo_csv_post' })

export type BodyAssessIpSetCsvV1GeoCsvPost = Schema.Schema.Type<
  typeof BodyAssessIpSetCsvV1GeoCsvPostSchema
>

export const BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPutSchema = Schema.Struct({
  status: Schema.Literals(['ACTIVE', 'INACTIVE']).annotate({
    description: 'The status of the list. ACTIVE or INACTIVE',
  }),
}).annotate({
  identifier: 'Body_change_status_of_the_allowlist_v1_allowlist_public__allowlist_id__put',
})

export type BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPut = Schema.Schema.Type<
  typeof BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPutSchema
>

export const BodyChangeStatusOfTheDenylistV1DenylistPublicDenylistIdPutSchema = Schema.Struct({
  status: Schema.Literals(['ACTIVE', 'INACTIVE']).annotate({
    description: 'The status of the list. ACTIVE or INACTIVE',
  }),
}).annotate({
  identifier: 'Body_change_status_of_the_denylist_v1_denylist_public__denylist_id__put',
})

export type BodyChangeStatusOfTheDenylistV1DenylistPublicDenylistIdPut = Schema.Schema.Type<
  typeof BodyChangeStatusOfTheDenylistV1DenylistPublicDenylistIdPutSchema
>

export const BodyChangeStatusOfTheOriginAllowlistV1AllowlistPrivateAllowlistIdOriginPutSchema =
  Schema.Struct({
    origin: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2083, {
        expected: 'a string of at most 2083 characters',
      }),
    ).annotate({ description: 'The protocol and domain of the origin to change the status' }),
    status: Schema.Literals(['ACTIVE', 'INACTIVE', 'DELETED']).annotate({
      description: 'The status of the list. ACTIVE, INACTIVE, DELETED',
    }),
  }).annotate({
    identifier:
      'Body_change_status_of_the_origin_allowlist_v1_allowlist_private__allowlist_id__origin_put',
  })

export type BodyChangeStatusOfTheOriginAllowlistV1AllowlistPrivateAllowlistIdOriginPut =
  Schema.Schema.Type<
    typeof BodyChangeStatusOfTheOriginAllowlistV1AllowlistPrivateAllowlistIdOriginPutSchema
  >

export const BodyChangeStatusOfTheOriginAllowlistV1AllowlistPublicAllowlistIdOriginPutSchema =
  Schema.Struct({
    origin: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2083, {
        expected: 'a string of at most 2083 characters',
      }),
    ).annotate({ description: 'The protocol and domain of the origin to change the status' }),
    status: Schema.Literals(['ACTIVE', 'INACTIVE', 'DELETED']).annotate({
      description: 'The status of the list. ACTIVE, INACTIVE, DELETED',
    }),
  }).annotate({
    identifier:
      'Body_change_status_of_the_origin_allowlist_v1_allowlist_public__allowlist_id__origin_put',
  })

export type BodyChangeStatusOfTheOriginAllowlistV1AllowlistPublicAllowlistIdOriginPut =
  Schema.Schema.Type<
    typeof BodyChangeStatusOfTheOriginAllowlistV1AllowlistPublicAllowlistIdOriginPutSchema
  >

export const BodyChangeStatusOfTheOriginDenylistV1DenylistPrivateDenylistIdOriginPutSchema =
  Schema.Struct({
    origin: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2083, {
        expected: 'a string of at most 2083 characters',
      }),
    ).annotate({ description: 'The protocol and domain of the origin to change the status' }),
    status: Schema.Literals(['ACTIVE', 'INACTIVE', 'DELETED']).annotate({
      description: 'The status of the list. ACTIVE, INACTIVE, DELETED',
    }),
  }).annotate({
    identifier:
      'Body_change_status_of_the_origin_denylist_v1_denylist_private__denylist_id__origin_put',
  })

export type BodyChangeStatusOfTheOriginDenylistV1DenylistPrivateDenylistIdOriginPut =
  Schema.Schema.Type<
    typeof BodyChangeStatusOfTheOriginDenylistV1DenylistPrivateDenylistIdOriginPutSchema
  >

export const BodyChangeStatusOfTheOriginDenylistV1DenylistPublicDenylistIdOriginPutSchema =
  Schema.Struct({
    origin: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2083, {
        expected: 'a string of at most 2083 characters',
      }),
    ).annotate({ description: 'The protocol and domain of the origin to change the status' }),
    status: Schema.Literals(['ACTIVE', 'INACTIVE', 'DELETED']).annotate({
      description: 'The status of the list. ACTIVE, INACTIVE, DELETED',
    }),
  }).annotate({
    identifier:
      'Body_change_status_of_the_origin_denylist_v1_denylist_public__denylist_id__origin_put',
  })

export type BodyChangeStatusOfTheOriginDenylistV1DenylistPublicDenylistIdOriginPut =
  Schema.Schema.Type<
    typeof BodyChangeStatusOfTheOriginDenylistV1DenylistPublicDenylistIdOriginPutSchema
  >

export const PrivateAclGroupListInputSchema = Schema.Struct({
  description: Schema.String,
  name: Schema.String,
  resource_type: Schema.Literals([
    'UNKNOWN',
    'CIDR',
    'COUNTRY',
    'CONTINENT',
    'AS',
    'DATACENTER',
    'USERAGENT',
  ]),
  tags: Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/))),
  ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'PrivateAclGroupListInput' })

export type PrivateAclGroupListInput = Schema.Schema.Type<typeof PrivateAclGroupListInputSchema>

export const BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePostSchema = Schema.Struct({
  payload: PrivateAclGroupListInputSchema.annotate({
    description: 'The information needed to create a new allowlist',
  }),
}).annotate({ identifier: 'Body_create_private_allowlist_of_the_user_v1_allowlist_private_post' })

export type BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePost = Schema.Schema.Type<
  typeof BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePostSchema
>

export const BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePostSchema = Schema.Struct({
  payload: PrivateAclGroupListInputSchema.annotate({
    description: 'The information needed to create a new denylist',
  }),
}).annotate({ identifier: 'Body_create_private_denylist_of_the_user_v1_denylist_private_post' })

export type BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePost = Schema.Schema.Type<
  typeof BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePostSchema
>

export const BodyDeleteTokenV1OriginTokenDeleteSchema = Schema.Struct({
  origin_token_id: Schema.String,
}).annotate({ identifier: 'Body_delete_token_v1_origin_token_delete' })

export type BodyDeleteTokenV1OriginTokenDelete = Schema.Schema.Type<
  typeof BodyDeleteTokenV1OriginTokenDeleteSchema
>

export const BodyDisableOriginTokenV1OriginTokenDisablePutSchema = Schema.Struct({
  origin_token_id: Schema.String,
}).annotate({ identifier: 'Body_disable_origin_token_v1_origin_token_disable_put' })

export type BodyDisableOriginTokenV1OriginTokenDisablePut = Schema.Schema.Type<
  typeof BodyDisableOriginTokenV1OriginTokenDisablePutSchema
>

export const BodyEnableOriginTokenV1OriginTokenEnablePutSchema = Schema.Struct({
  origin_token_id: Schema.String,
}).annotate({ identifier: 'Body_enable_origin_token_v1_origin_token_enable_put' })

export type BodyEnableOriginTokenV1OriginTokenEnablePut = Schema.Schema.Type<
  typeof BodyEnableOriginTokenV1OriginTokenEnablePutSchema
>

export const BodyParseUserAgentsCsvV1UaCsvPostSchema = Schema.Struct({
  csv_file: Schema.instanceOf(File).annotate({
    description: 'The CSV file with the User Agents to parse',
  }),
}).annotate({ identifier: 'Body_parse_user_agents_csv_v1_ua_csv_post' })

export type BodyParseUserAgentsCsvV1UaCsvPost = Schema.Schema.Type<
  typeof BodyParseUserAgentsCsvV1UaCsvPostSchema
>

export const BodyQueryAsnPrefixInformationV1AsnPrefixPostSchema = Schema.Struct({
  prefix: Schema.String,
}).annotate({ identifier: 'Body_query_asn_prefix_information_v1_asn_prefix_post' })

export type BodyQueryAsnPrefixInformationV1AsnPrefixPost = Schema.Schema.Type<
  typeof BodyQueryAsnPrefixInformationV1AsnPrefixPostSchema
>

export const BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPostSchema = Schema.Struct({
  prefix: Schema.String,
}).annotate({ identifier: 'Body_query_datacenter_prefix_information_v1_datacenter_prefix_post' })

export type BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPost = Schema.Schema.Type<
  typeof BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPostSchema
>

export const BodyQueryOriginStatusV1OriginStatusPostSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
        ),
      ),
      Schema.String.check(
        Schema.isPattern(
          /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
        ),
      ),
    ]).annotate({ description: 'The IP address to query the status' }),
  ),
  cookie_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The cookie id to query the status',
    }),
  ),
}).annotate({ identifier: 'Body_query_origin_status_v1_origin_status_post' })

export type BodyQueryOriginStatusV1OriginStatusPost = Schema.Schema.Type<
  typeof BodyQueryOriginStatusV1OriginStatusPostSchema
>

export const BodyQueryOriginTokenInfoV1OriginTokenPostSchema = Schema.Struct({
  origin_token_id: Schema.String,
}).annotate({ identifier: 'Body_query_origin_token_info_v1_origin_token_post' })

export type BodyQueryOriginTokenInfoV1OriginTokenPost = Schema.Schema.Type<
  typeof BodyQueryOriginTokenInfoV1OriginTokenPostSchema
>

export const BodyUpdateConfigurationOriginV1OriginPutSchema = Schema.Struct({
  config: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'The configuration information to store in the origin.',
    }),
  ),
  origin: Schema.String.annotate({ description: 'The origin site to modify the configruation' }),
}).annotate({ identifier: 'Body_update_configuration_origin_v1_origin_put' })

export type BodyUpdateConfigurationOriginV1OriginPut = Schema.Schema.Type<
  typeof BodyUpdateConfigurationOriginV1OriginPutSchema
>

export const BodyUpdatePrivateAllowlistOfTheUserV1AllowlistPrivateAllowlistIdPutSchema =
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The human readable full description of the list' }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the list' })),
    tags: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/))).annotate({
        description: 'The list of tags to associate with the list',
      }),
    ),
    ttl: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Optional. The Time To Live (TTL) of a resource in the list in seconds.',
      }),
    ),
  }).annotate({
    identifier: 'Body_update_private_allowlist_of_the_user_v1_allowlist_private__allowlist_id__put',
  })

export type BodyUpdatePrivateAllowlistOfTheUserV1AllowlistPrivateAllowlistIdPut =
  Schema.Schema.Type<
    typeof BodyUpdatePrivateAllowlistOfTheUserV1AllowlistPrivateAllowlistIdPutSchema
  >

export const BodyUpdatePrivateContentOfTheAllowlistOfTheUserV1AllowlistPrivateAllowlistIdContentPutSchema =
  Schema.Struct({
    append: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'The name of the resources to append to the allowlist',
      }),
    ),
    remove: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'The name of the resources to remove from the allowlist',
      }),
    ),
  }).annotate({
    identifier:
      'Body_update_private_content_of_the_allowlist_of_the_user_v1_allowlist_private__allowlist_id__content_put',
  })

export type BodyUpdatePrivateContentOfTheAllowlistOfTheUserV1AllowlistPrivateAllowlistIdContentPut =
  Schema.Schema.Type<
    typeof BodyUpdatePrivateContentOfTheAllowlistOfTheUserV1AllowlistPrivateAllowlistIdContentPutSchema
  >

export const BodyUpdatePrivateContentOfTheDenylistOfTheUserV1DenylistPrivateDenylistIdContentPutSchema =
  Schema.Struct({
    append: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'The name of the resources to append to the denylist',
      }),
    ),
    remove: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'The name of the resources to remove from the denylist',
      }),
    ),
  }).annotate({
    identifier:
      'Body_update_private_content_of_the_denylist_of_the_user_v1_denylist_private__denylist_id__content_put',
  })

export type BodyUpdatePrivateContentOfTheDenylistOfTheUserV1DenylistPrivateDenylistIdContentPut =
  Schema.Schema.Type<
    typeof BodyUpdatePrivateContentOfTheDenylistOfTheUserV1DenylistPrivateDenylistIdContentPutSchema
  >

export const BodyUpdatePrivateDenylistOfTheUserV1DenylistPrivateDenylistIdPutSchema = Schema.Struct(
  {
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The human readable full description of the list' }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the list' })),
    tags: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/))).annotate({
        description: 'The list of tags to associate with the list',
      }),
    ),
    ttl: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Optional. The Time To Live (TTL) of a resource in the list in seconds.',
      }),
    ),
  },
).annotate({
  identifier: 'Body_update_private_denylist_of_the_user_v1_denylist_private__denylist_id__put',
})

export type BodyUpdatePrivateDenylistOfTheUserV1DenylistPrivateDenylistIdPut = Schema.Schema.Type<
  typeof BodyUpdatePrivateDenylistOfTheUserV1DenylistPrivateDenylistIdPutSchema
>

export const DatacenterOutputSchema = Schema.Struct({
  asn: Schema.String,
  description: Schema.optionalKey(Schema.String),
  name: Schema.String,
  prefixes: Schema.String,
  risk: Schema.optionalKey(Schema.Literals(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH'])),
  score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  self: Schema.String,
  source: Schema.String,
  status: Schema.Literals(['disabled', 'enabled']).pipe(
    Schema.withDecodingDefault(Effect.succeed('enabled')),
  ),
}).annotate({ identifier: 'DatacenterOutput' })

export type DatacenterOutput = Schema.Schema.Type<typeof DatacenterOutputSchema>

export const DatacenterPrefixOutputSchema = Schema.Struct({
  datacenter: Schema.String,
  ip_abuse_total: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  max_score: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  min_score: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  risk: Schema.optionalKey(Schema.Literals(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH'])),
  score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  self: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DatacenterPrefixOutput' })

export type DatacenterPrefixOutput = Schema.Schema.Type<typeof DatacenterPrefixOutputSchema>

export const DatacenterPrefixesOutputSchema = Schema.Struct({
  prefixes_v4: Schema.Array(DatacenterPrefixOutputSchema),
  prefixes_v6: Schema.Array(DatacenterPrefixOutputSchema),
  self: Schema.String,
}).annotate({ identifier: 'DatacenterPrefixesOutput' })

export type DatacenterPrefixesOutput = Schema.Schema.Type<typeof DatacenterPrefixesOutputSchema>

export const DatasetTypeOutputSchema = Schema.Struct({
  description: Schema.String,
  items: Schema.Number.check(Schema.isInt()),
  name: Schema.String,
  self: Schema.String,
  status: Schema.Literals(['ENABLED', 'DISABLED']),
  type: Schema.Literals(['ip', 'domain']),
})
  .annotate({ description: 'The Status information' })
  .annotate({ identifier: 'DatasetTypeOutput' })

export type DatasetTypeOutput = Schema.Schema.Type<typeof DatasetTypeOutputSchema>

export const DatasetTypeCollectionOutputSchema = Schema.Struct({
  self: Schema.String,
  types: Schema.Array(DatasetTypeOutputSchema),
}).annotate({ identifier: 'DatasetTypeCollectionOutput' })

export type DatasetTypeCollectionOutput = Schema.Schema.Type<
  typeof DatasetTypeCollectionOutputSchema
>

export const DeviceOutputSchema = Schema.Struct({
  code: Schema.String,
  description: Schema.String,
}).annotate({ identifier: 'DeviceOutput' })

export type DeviceOutput = Schema.Schema.Type<typeof DeviceOutputSchema>

export const FamilyOutputSchema = Schema.Struct({
  code: Schema.String,
  description: Schema.String,
}).annotate({ identifier: 'FamilyOutput' })

export type FamilyOutput = Schema.Schema.Type<typeof FamilyOutputSchema>

export const GeoIPOutputSchema = Schema.Struct({
  accuracy_radius: Schema.Number,
  asn_country_iso_code: Schema.String,
  city_geoname_code: Schema.Number.check(Schema.isInt()),
  city_name: Schema.String,
  continent_code: Schema.String,
  country_iso_code: Schema.String,
  hostnames: Schema.Array(Schema.String),
  latitude: Schema.Number,
  longitude: Schema.Number,
  postal_code: Schema.String,
  region_geoname_code: Schema.Number.check(Schema.isInt()),
  region_name: Schema.String,
  self: Schema.optionalKey(Schema.String),
  time_zone: Schema.String,
}).annotate({ identifier: 'GeoIPOutput' })

export type GeoIPOutput = Schema.Schema.Type<typeof GeoIPOutputSchema>

export const GeoIPCollectionOutputSchema = Schema.Struct({
  results: Schema.Array(GeoIPOutputSchema),
  self: Schema.String,
}).annotate({ identifier: 'GeoIPCollectionOutput' })

export type GeoIPCollectionOutput = Schema.Schema.Type<typeof GeoIPCollectionOutputSchema>

export const ValidationErrorSchema = Schema.Struct({
  loc: Schema.Array(Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())])),
  msg: Schema.String,
  type: Schema.String,
}).annotate({ identifier: 'ValidationError' })

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.Array(ValidationErrorSchema)),
}).annotate({ identifier: 'HTTPValidationError' })

export type HTTPValidationError = Schema.Schema.Type<typeof HTTPValidationErrorSchema>

export const IPAssessmentOutputSchema = Schema.Struct({
  allowlisted: Schema.String,
  asn: Schema.String,
  asn_prefix: Schema.String,
  datacenter: Schema.String,
  datacenter_prefix: Schema.String,
  datasets: Schema.Array(Schema.String),
  denylisted: Schema.String,
  first_appearance: Schema.Array(Schema.String),
  last_appearance: Schema.Array(Schema.String),
  reason: Schema.String,
  risk: Schema.Literals(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH']),
  score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  self: Schema.optionalKey(Schema.String),
  sources: Schema.Array(Schema.String),
}).annotate({ identifier: 'IPAssessmentOutput' })

export type IPAssessmentOutput = Schema.Schema.Type<typeof IPAssessmentOutputSchema>

export const IPAssessmentCollectionOutputSchema = Schema.Struct({
  results: Schema.Array(IPAssessmentOutputSchema),
  self: Schema.String,
}).annotate({ identifier: 'IPAssessmentCollectionOutput' })

export type IPAssessmentCollectionOutput = Schema.Schema.Type<
  typeof IPAssessmentCollectionOutputSchema
>

export const IPListOutputSchema = Schema.Struct({
  dataset: Schema.String,
  expiry: Schema.Number.check(Schema.isInt()),
  last_report: Schema.Number.check(Schema.isInt()),
  protocol: Schema.Literals(['ALL', 'IPV4', 'IPV6']),
  self: Schema.String,
  tags: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/))),
  ),
  total_reports: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'IPListOutput' })

export type IPListOutput = Schema.Schema.Type<typeof IPListOutputSchema>

export const IPListCollectionOutputSchema = Schema.Struct({
  addresses: Schema.Array(IPListOutputSchema),
  self: Schema.String,
}).annotate({ identifier: 'IPListCollectionOutput' })

export type IPListCollectionOutput = Schema.Schema.Type<typeof IPListCollectionOutputSchema>

export const IPLogOutputSchema = Schema.StructWithRest(
  Schema.Struct({
    action: Schema.Literals(['ADD', 'DELETE']),
    cidr: Schema.optionalKey(Schema.String),
    dataset: Schema.String,
    lapse: Schema.Literals(['1H', '6H', '12H', '1D', '7D', '30D', '90D', '180D', '365D']),
    risk: Schema.Literals(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH']),
    score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    self: Schema.optionalKey(Schema.String),
    source: Schema.String,
    timestamp: Schema.Number.check(Schema.isInt()),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['debug'].every((key) => key in input)))
  .annotate({ identifier: 'IPLogOutput' })

export type IPLogOutput = Schema.Schema.Type<typeof IPLogOutputSchema>

export const IPLogCollectionOutputSchema = Schema.StructWithRest(
  Schema.Struct({ logs: Schema.Array(IPLogOutputSchema), self: Schema.optionalKey(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['debug'].every((key) => key in input)))
  .annotate({ identifier: 'IPLogCollectionOutput' })

export type IPLogCollectionOutput = Schema.Schema.Type<typeof IPLogCollectionOutputSchema>

export const OSOutputSchema = Schema.Struct({
  code: Schema.String,
  description: Schema.String,
  family: Schema.String,
  vendor: Schema.String,
}).annotate({ identifier: 'OSOutput' })

export type OSOutput = Schema.Schema.Type<typeof OSOutputSchema>

export const OriginAddressStatusOutputSchema = Schema.Struct({
  address: Schema.String,
  created_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  expiry: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  log_id: Schema.optionalKey(Schema.String),
  status: Schema.String,
  updated_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'OriginAddressStatusOutput' })

export type OriginAddressStatusOutput = Schema.Schema.Type<typeof OriginAddressStatusOutputSchema>

export const OriginAddressStatusCollectionOutputSchema = Schema.Struct({
  addresses: Schema.Array(OriginAddressStatusOutputSchema),
  page: Schema.Number.check(Schema.isInt()),
  page_size: Schema.Number.check(Schema.isInt()),
  self: Schema.String,
}).annotate({ identifier: 'OriginAddressStatusCollectionOutput' })

export type OriginAddressStatusCollectionOutput = Schema.Schema.Type<
  typeof OriginAddressStatusCollectionOutputSchema
>

export const OriginClientAnalysisOutputSchema = Schema.Struct({
  client_browser: Schema.Number.check(Schema.isInt()),
  client_crawler: Schema.Number.check(Schema.isInt()),
  client_email: Schema.Number.check(Schema.isInt()),
  client_library: Schema.Number.check(Schema.isInt()),
  client_mobile_browser: Schema.Number.check(Schema.isInt()),
  client_multimedia_player: Schema.Number.check(Schema.isInt()),
  client_offline_browser: Schema.Number.check(Schema.isInt()),
  client_total: Schema.Number.check(Schema.isInt()),
  client_ua_anonymizer: Schema.Number.check(Schema.isInt()),
  client_unrecognized: Schema.Number.check(Schema.isInt()),
  client_validator: Schema.Number.check(Schema.isInt()),
  client_wap_browser: Schema.Number.check(Schema.isInt()),
  crawler_feed_fetcher: Schema.Number.check(Schema.isInt()),
  crawler_link_checker: Schema.Number.check(Schema.isInt()),
  crawler_marketing: Schema.Number.check(Schema.isInt()),
  crawler_screenshot_creator: Schema.Number.check(Schema.isInt()),
  crawler_search_engine_bot: Schema.Number.check(Schema.isInt()),
  crawler_site_monitor: Schema.Number.check(Schema.isInt()),
  crawler_speed_tester: Schema.Number.check(Schema.isInt()),
  crawler_tool: Schema.Number.check(Schema.isInt()),
  crawler_total: Schema.Number.check(Schema.isInt()),
  crawler_uncategorised: Schema.Number.check(Schema.isInt()),
  crawler_unrecognized: Schema.Number.check(Schema.isInt()),
  crawler_virus_scanner: Schema.Number.check(Schema.isInt()),
  crawler_vulnerability_scanner: Schema.Number.check(Schema.isInt()),
  crawler_web_scraper: Schema.Number.check(Schema.isInt()),
  timestamp: Schema.Number.check(Schema.isInt()),
  total: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'OriginClientAnalysisOutput' })

export type OriginClientAnalysisOutput = Schema.Schema.Type<typeof OriginClientAnalysisOutputSchema>

export const OriginClientAnalysisCollectionOutputSchema = Schema.Struct({
  data: Schema.Array(OriginClientAnalysisOutputSchema),
  from_timestamp: Schema.Number.check(Schema.isInt()),
  interval: Schema.String,
  self: Schema.String,
  to_timestamp: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'OriginClientAnalysisCollectionOutput' })

export type OriginClientAnalysisCollectionOutput = Schema.Schema.Type<
  typeof OriginClientAnalysisCollectionOutputSchema
>

export const OriginOutputSchema = Schema.Struct({
  actions: Schema.String,
  addresses: Schema.String,
  config: Schema.Struct({}),
  cookies: Schema.String,
  created_at: Schema.Number.check(Schema.isInt()),
  logs: Schema.String,
  origin: Schema.String,
  scripts: Schema.String,
  self: Schema.String,
  status: Schema.Literals(['ENABLED', 'DISABLED']),
  token: Schema.String,
  updated_at: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'OriginOutput' })

export type OriginOutput = Schema.Schema.Type<typeof OriginOutputSchema>

export const OriginCollectionOutputSchema = Schema.Struct({
  origins: Schema.Array(OriginOutputSchema),
  self: Schema.String,
}).annotate({ identifier: 'OriginCollectionOutput' })

export type OriginCollectionOutput = Schema.Schema.Type<typeof OriginCollectionOutputSchema>

export const OriginCookieIdStatusOutputSchema = Schema.Struct({
  cookie_id: Schema.String,
  created_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  expiry: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  log_id: Schema.optionalKey(Schema.String),
  status: Schema.String,
  updated_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'OriginCookieIdStatusOutput' })

export type OriginCookieIdStatusOutput = Schema.Schema.Type<typeof OriginCookieIdStatusOutputSchema>

export const OriginCookieIdStatusCollectionOutputSchema = Schema.Struct({
  cookie_ids: Schema.Array(OriginCookieIdStatusOutputSchema),
  page: Schema.Number.check(Schema.isInt()),
  page_size: Schema.Number.check(Schema.isInt()),
  self: Schema.String,
}).annotate({ identifier: 'OriginCookieIdStatusCollectionOutput' })

export type OriginCookieIdStatusCollectionOutput = Schema.Schema.Type<
  typeof OriginCookieIdStatusCollectionOutputSchema
>

export const OriginScriptsOutputSchema = Schema.Struct({
  detection: Schema.String,
  self: Schema.String,
}).annotate({ identifier: 'OriginScriptsOutput' })

export type OriginScriptsOutput = Schema.Schema.Type<typeof OriginScriptsOutputSchema>

export const OriginStatusDetailsOutputSchema = Schema.Struct({
  cardinality: Schema.Number.check(Schema.isInt()),
  description: Schema.String,
  self: Schema.String,
  status: Schema.String,
}).annotate({ identifier: 'OriginStatusDetailsOutput' })

export type OriginStatusDetailsOutput = Schema.Schema.Type<typeof OriginStatusDetailsOutputSchema>

export const OriginStatusDetailsCollectionOutputSchema = Schema.Struct({
  list: Schema.Array(OriginStatusDetailsOutputSchema),
  self: Schema.String,
}).annotate({ identifier: 'OriginStatusDetailsCollectionOutput' })

export type OriginStatusDetailsCollectionOutput = Schema.Schema.Type<
  typeof OriginStatusDetailsCollectionOutputSchema
>

export const OriginStatusOutputSchema = Schema.Struct({
  address: Schema.optionalKey(OriginAddressStatusOutputSchema),
  cookie_id: Schema.optionalKey(OriginCookieIdStatusOutputSchema),
  self: Schema.String,
}).annotate({ identifier: 'OriginStatusOutput' })

export type OriginStatusOutput = Schema.Schema.Type<typeof OriginStatusOutputSchema>

export const OriginTokenOutputSchema = Schema.Struct({
  created_at: Schema.Number.check(Schema.isInt()),
  origin: Schema.String,
  region_id: Schema.String,
  self: Schema.String,
  status: Schema.Literals(['ENABLED', 'DISABLED']),
  updated_at: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'OriginTokenOutput' })

export type OriginTokenOutput = Schema.Schema.Type<typeof OriginTokenOutputSchema>

export const OriginTokenCollectionOutputSchema = Schema.Struct({
  self: Schema.String,
  tokens: Schema.Array(OriginTokenOutputSchema),
}).annotate({ identifier: 'OriginTokenCollectionOutput' })

export type OriginTokenCollectionOutput = Schema.Schema.Type<
  typeof OriginTokenCollectionOutputSchema
>

export const OriginTokenInputSchema = Schema.Struct({ origin: Schema.String }).annotate({
  identifier: 'OriginTokenInput',
})

export type OriginTokenInput = Schema.Schema.Type<typeof OriginTokenInputSchema>

export const OriginTrafficAnalysisOutputSchema = Schema.Struct({
  asn_risky: Schema.Number.check(Schema.isInt()),
  bots: Schema.Number.check(Schema.isInt()),
  datacenters: Schema.Number.check(Schema.isInt()),
  denylists: Schema.Number.check(Schema.isInt()),
  network_country_mismatches: Schema.Number.check(Schema.isInt()),
  score_high: Schema.Number.check(Schema.isInt()),
  timestamp: Schema.Number.check(Schema.isInt()),
  total: Schema.Number.check(Schema.isInt()),
  webdrivers: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'OriginTrafficAnalysisOutput' })

export type OriginTrafficAnalysisOutput = Schema.Schema.Type<
  typeof OriginTrafficAnalysisOutputSchema
>

export const OriginTrafficAnalysisCollectionOutputSchema = Schema.Struct({
  data: Schema.Array(OriginTrafficAnalysisOutputSchema),
  from_timestamp: Schema.Number.check(Schema.isInt()),
  interval: Schema.String,
  self: Schema.String,
  to_timestamp: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'OriginTrafficAnalysisCollectionOutput' })

export type OriginTrafficAnalysisCollectionOutput = Schema.Schema.Type<
  typeof OriginTrafficAnalysisCollectionOutputSchema
>

export const PrivateAclGroupListOutputSchema = Schema.Struct({
  content: Schema.String,
  created_at: Schema.Number.check(Schema.isInt()),
  description: Schema.String,
  list_type: Schema.Literals(['UNKNOWN', 'ALLOW', 'DENY']),
  name: Schema.String,
  origins: Schema.optionalKey(AclGroupOriginCollectionOutputSchema),
  resource_type: Schema.Literals([
    'UNKNOWN',
    'CIDR',
    'COUNTRY',
    'CONTINENT',
    'AS',
    'DATACENTER',
    'USERAGENT',
  ]),
  self: Schema.String,
  tags: Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/))),
  ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  updated_at: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'PrivateAclGroupListOutput' })

export type PrivateAclGroupListOutput = Schema.Schema.Type<typeof PrivateAclGroupListOutputSchema>

export const PrivateAclGroupListCollectionOutputSchema = Schema.Struct({
  lists: Schema.Array(PrivateAclGroupListOutputSchema),
  self: Schema.String,
}).annotate({ identifier: 'PrivateAclGroupListCollectionOutput' })

export type PrivateAclGroupListCollectionOutput = Schema.Schema.Type<
  typeof PrivateAclGroupListCollectionOutputSchema
>

export const PrivateAclListCollectionOutputSchema = Schema.Struct({
  asns: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  cidrs: Schema.optionalKey(Schema.Array(Schema.Union([Schema.String, Schema.String]))),
  continents: Schema.optionalKey(
    Schema.Array(Schema.Literals(['AF', 'AN', 'AS', 'EU', 'NA', 'OC', 'SA'])),
  ),
  countries: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
  datacenters: Schema.optionalKey(Schema.Array(Schema.String)),
  self: Schema.String,
  user_agents: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'PrivateAclListCollectionOutput' })

export type PrivateAclListCollectionOutput = Schema.Schema.Type<
  typeof PrivateAclListCollectionOutputSchema
>

export const PublicAclGroupListOutputSchema = Schema.Struct({
  created_at: Schema.Number.check(Schema.isInt()),
  description: Schema.String,
  list_type: Schema.Literals(['UNKNOWN', 'ALLOW', 'DENY']),
  name: Schema.String,
  origins: Schema.optionalKey(AclGroupOriginCollectionOutputSchema),
  resource_type: Schema.Literals([
    'UNKNOWN',
    'CIDR',
    'COUNTRY',
    'CONTINENT',
    'AS',
    'DATACENTER',
    'USERAGENT',
  ]),
  self: Schema.String,
  status: Schema.optionalKey(Schema.Literals(['INACTIVE', 'ACTIVE', 'EXPIRED'])),
  tags: Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/))),
  ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  updated_at: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'PublicAclGroupListOutput' })

export type PublicAclGroupListOutput = Schema.Schema.Type<typeof PublicAclGroupListOutputSchema>

export const PublicAclGroupListCollectionOutputSchema = Schema.Struct({
  lists: Schema.Array(PublicAclGroupListOutputSchema),
  self: Schema.String,
}).annotate({ identifier: 'PublicAclGroupListCollectionOutput' })

export type PublicAclGroupListCollectionOutput = Schema.Schema.Type<
  typeof PublicAclGroupListCollectionOutputSchema
>

export const V1ModelsSourceSourceOutputSchema = Schema.Struct({
  dataset: Schema.String,
  description: Schema.String,
  maximum_risk: Schema.Literals(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH']),
  maximum_score: Schema.Number.check(Schema.isInt()),
  minimum_risk: Schema.Literals(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH']),
  minimum_score: Schema.Number.check(Schema.isInt()),
  name: Schema.String,
  refresh: Schema.Literals(['1H', '6H', '12H', '1D', '7D', '30D', '90D', '180D', '365D']),
  self: Schema.String,
  source: Schema.String,
  time_ranges: Schema.Array(Schema.String),
  updated_at: Schema.Number.check(Schema.isInt()),
  url: Schema.String,
}).annotate({ identifier: 'v1__models__source__SourceOutput' })

export type V1ModelsSourceSourceOutput = Schema.Schema.Type<typeof V1ModelsSourceSourceOutputSchema>

export const SourceCollectionOutputSchema = Schema.Struct({
  self: Schema.String,
  sources: Schema.Array(V1ModelsSourceSourceOutputSchema),
}).annotate({ identifier: 'SourceCollectionOutput' })

export type SourceCollectionOutput = Schema.Schema.Type<typeof SourceCollectionOutputSchema>

export const SourceTimeRangeOutputSchema = Schema.Struct({
  items: Schema.Number.check(Schema.isInt()),
  lapse: Schema.Literals(['1H', '6H', '12H', '1D', '7D', '30D', '90D', '180D', '365D']),
  risk: Schema.Literals(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH']),
  score: Schema.Number.check(Schema.isInt()),
  self: Schema.String,
  source: Schema.String,
  updated_at: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'SourceTimeRangeOutput' })

export type SourceTimeRangeOutput = Schema.Schema.Type<typeof SourceTimeRangeOutputSchema>

export const TokenOutputSchema = Schema.Struct({
  created_at: Schema.Number.check(Schema.isInt()),
  last_minute_bucket_init_value: Schema.Number.check(Schema.isInt()),
  last_minute_bucket_refill_ratio: Schema.Number.check(Schema.isInt()),
  last_minute_bucket_refresh: Schema.Number.check(Schema.isInt()),
  last_minute_bucket_value: Schema.Number.check(Schema.isInt()),
  last_month_bucket_init_value: Schema.Number.check(Schema.isInt()),
  last_month_bucket_refresh: Schema.Number.check(Schema.isInt()),
  last_month_bucket_value: Schema.Number.check(Schema.isInt()),
  region_id: Schema.String,
  self: Schema.String,
  status: Schema.Literals(['ENABLED', 'DISABLED']),
  updated_at: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'TokenOutput' })

export type TokenOutput = Schema.Schema.Type<typeof TokenOutputSchema>

export const TypeOutputSchema = Schema.Struct({
  code: Schema.String,
  description: Schema.String,
  type: Schema.Literals(['INTERACTIVE', 'CRAWLER', 'UNKNOWN']),
}).annotate({ identifier: 'TypeOutput' })

export type TypeOutput = Schema.Schema.Type<typeof TypeOutputSchema>

export const UAOutputSchema = Schema.Struct({
  agent: Schema.String,
  classification: Schema.Literals(['CRAWLER', 'CLIENT', 'UNKNOWN']),
  device: Schema.String,
  engine: Schema.String,
  family: Schema.String,
  frequent: Schema.Literals(['COMMON', 'RARE', 'VERY_RARE', 'UNKNOWN']),
  latest: Schema.String,
  os: Schema.String,
  self: Schema.optionalKey(Schema.String),
  string: Schema.String,
  type: Schema.String,
  vendor: Schema.String,
  version: Schema.String,
}).annotate({ identifier: 'UAOutput' })

export type UAOutput = Schema.Schema.Type<typeof UAOutputSchema>

export const UACollectionOutputSchema = Schema.Struct({
  results: Schema.Array(UAOutputSchema),
  self: Schema.String,
}).annotate({ identifier: 'UACollectionOutput' })

export type UACollectionOutput = Schema.Schema.Type<typeof UACollectionOutputSchema>

export const VendorOutputSchema = Schema.Struct({
  code: Schema.String,
  description: Schema.String,
}).annotate({ identifier: 'VendorOutput' })

export type VendorOutput = Schema.Schema.Type<typeof VendorOutputSchema>

export const HTTPBearerSecurityScheme = { scheme: 'bearer', type: 'http' }
