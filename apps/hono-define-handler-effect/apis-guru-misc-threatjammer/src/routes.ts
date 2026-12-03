import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AclGroupOriginOutputSchema = Schema.Struct({
  created_at: Schema.Number.check(Schema.isInt()),
  origin: Schema.String,
  self: Schema.String,
  status: Schema.Literals(['INACTIVE', 'ACTIVE', 'EXPIRED']),
  updated_at: Schema.Number.check(Schema.isInt()),
})

export type AclGroupOriginOutput = Schema.Schema.Type<typeof AclGroupOriginOutputSchema>

export const AclGroupOriginCollectionOutputSchema = Schema.Struct({
  lists: Schema.Array(AclGroupOriginOutputSchema),
  self: Schema.String,
})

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
})

export type AclListCollectionOutput = Schema.Schema.Type<typeof AclListCollectionOutputSchema>

export const V1ModelsTokenSourceOutputSchema = Schema.Struct({
  address: Schema.String,
  body: Schema.String,
  method: Schema.String,
  status_code: Schema.Number.check(Schema.isInt()),
  ua_string: Schema.String,
  uri: Schema.String,
})

export type V1ModelsTokenSourceOutput = Schema.Schema.Type<typeof V1ModelsTokenSourceOutputSchema>

export const ActivityOutputSchema = Schema.Struct({
  created_at: Schema.Number.check(Schema.isInt()),
  data: Schema.Struct({}),
  description: Schema.String,
  event: Schema.String,
  self: Schema.String,
  source: V1ModelsTokenSourceOutputSchema,
})

export type ActivityOutput = Schema.Schema.Type<typeof ActivityOutputSchema>

export const ActivityCollectionOutputSchema = Schema.Struct({
  activities: Schema.Array(ActivityOutputSchema),
  page: Schema.Number.check(Schema.isInt()),
  page_size: Schema.Number.check(Schema.isInt()),
  self: Schema.String,
})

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
})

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
}).annotate({
  description: 'AutonomousSystemPrefixResponse class to return the information to the user',
})

export type AutonomousSystemPrefixOutput = Schema.Schema.Type<
  typeof AutonomousSystemPrefixOutputSchema
>

export const AutonomousSystemPrefixesOutputSchema = Schema.Struct({
  asn: Schema.optionalKey(Schema.String),
  prefixes_v4: Schema.Array(AutonomousSystemPrefixOutputSchema),
  prefixes_v6: Schema.Array(AutonomousSystemPrefixOutputSchema),
  self: Schema.String,
})

export type AutonomousSystemPrefixesOutput = Schema.Schema.Type<
  typeof AutonomousSystemPrefixesOutputSchema
>

export const AutonomousSystemRegistryOutputSchema = Schema.Struct({
  code: Schema.String,
  name: Schema.String,
  self: Schema.String,
}).annotate({ description: 'The Registry information' })

export type AutonomousSystemRegistryOutput = Schema.Schema.Type<
  typeof AutonomousSystemRegistryOutputSchema
>

export const AutonomousSystemStatusOutputSchema = Schema.Struct({
  code: Schema.String,
  name: Schema.String,
  self: Schema.String,
}).annotate({ description: 'The Status information' })

export type AutonomousSystemStatusOutput = Schema.Schema.Type<
  typeof AutonomousSystemStatusOutputSchema
>

export const BodyAssessIpSetCsvV1AssessIpCsvPostSchema = Schema.Struct({
  csv_file: Schema.instanceOf(File).annotate({ description: 'The CSV file with the IP addresses' }),
})

export type BodyAssessIpSetCsvV1AssessIpCsvPost = Schema.Schema.Type<
  typeof BodyAssessIpSetCsvV1AssessIpCsvPostSchema
>

export const BodyAssessIpSetCsvV1GeoCsvPostSchema = Schema.Struct({
  csv_file: Schema.instanceOf(File).annotate({ description: 'The CSV file with the IP addresses' }),
})

export type BodyAssessIpSetCsvV1GeoCsvPost = Schema.Schema.Type<
  typeof BodyAssessIpSetCsvV1GeoCsvPostSchema
>

export const BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPutSchema = Schema.Struct({
  status: Schema.Literals(['ACTIVE', 'INACTIVE']).annotate({
    description: 'The status of the list. ACTIVE or INACTIVE',
  }),
})

export type BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPut = Schema.Schema.Type<
  typeof BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPutSchema
>

export const BodyChangeStatusOfTheDenylistV1DenylistPublicDenylistIdPutSchema = Schema.Struct({
  status: Schema.Literals(['ACTIVE', 'INACTIVE']).annotate({
    description: 'The status of the list. ACTIVE or INACTIVE',
  }),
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
})

export type PrivateAclGroupListInput = Schema.Schema.Type<typeof PrivateAclGroupListInputSchema>

export const BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePostSchema = Schema.Struct({
  payload: PrivateAclGroupListInputSchema.annotate({
    description: 'The information needed to create a new allowlist',
  }),
})

export type BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePost = Schema.Schema.Type<
  typeof BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePostSchema
>

export const BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePostSchema = Schema.Struct({
  payload: PrivateAclGroupListInputSchema.annotate({
    description: 'The information needed to create a new denylist',
  }),
})

export type BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePost = Schema.Schema.Type<
  typeof BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePostSchema
>

export const BodyDeleteTokenV1OriginTokenDeleteSchema = Schema.Struct({
  origin_token_id: Schema.String,
})

export type BodyDeleteTokenV1OriginTokenDelete = Schema.Schema.Type<
  typeof BodyDeleteTokenV1OriginTokenDeleteSchema
>

export const BodyDisableOriginTokenV1OriginTokenDisablePutSchema = Schema.Struct({
  origin_token_id: Schema.String,
})

export type BodyDisableOriginTokenV1OriginTokenDisablePut = Schema.Schema.Type<
  typeof BodyDisableOriginTokenV1OriginTokenDisablePutSchema
>

export const BodyEnableOriginTokenV1OriginTokenEnablePutSchema = Schema.Struct({
  origin_token_id: Schema.String,
})

export type BodyEnableOriginTokenV1OriginTokenEnablePut = Schema.Schema.Type<
  typeof BodyEnableOriginTokenV1OriginTokenEnablePutSchema
>

export const BodyParseUserAgentsCsvV1UaCsvPostSchema = Schema.Struct({
  csv_file: Schema.instanceOf(File).annotate({
    description: 'The CSV file with the User Agents to parse',
  }),
})

export type BodyParseUserAgentsCsvV1UaCsvPost = Schema.Schema.Type<
  typeof BodyParseUserAgentsCsvV1UaCsvPostSchema
>

export const BodyQueryAsnPrefixInformationV1AsnPrefixPostSchema = Schema.Struct({
  prefix: Schema.String,
})

export type BodyQueryAsnPrefixInformationV1AsnPrefixPost = Schema.Schema.Type<
  typeof BodyQueryAsnPrefixInformationV1AsnPrefixPostSchema
>

export const BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPostSchema = Schema.Struct({
  prefix: Schema.String,
})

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
})

export type BodyQueryOriginStatusV1OriginStatusPost = Schema.Schema.Type<
  typeof BodyQueryOriginStatusV1OriginStatusPostSchema
>

export const BodyQueryOriginTokenInfoV1OriginTokenPostSchema = Schema.Struct({
  origin_token_id: Schema.String,
})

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
})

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
)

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
})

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
})

export type DatacenterPrefixOutput = Schema.Schema.Type<typeof DatacenterPrefixOutputSchema>

export const DatacenterPrefixesOutputSchema = Schema.Struct({
  prefixes_v4: Schema.Array(DatacenterPrefixOutputSchema),
  prefixes_v6: Schema.Array(DatacenterPrefixOutputSchema),
  self: Schema.String,
})

export type DatacenterPrefixesOutput = Schema.Schema.Type<typeof DatacenterPrefixesOutputSchema>

export const DatasetTypeOutputSchema = Schema.Struct({
  description: Schema.String,
  items: Schema.Number.check(Schema.isInt()),
  name: Schema.String,
  self: Schema.String,
  status: Schema.Literals(['ENABLED', 'DISABLED']),
  type: Schema.Literals(['ip', 'domain']),
}).annotate({ description: 'The Status information' })

export type DatasetTypeOutput = Schema.Schema.Type<typeof DatasetTypeOutputSchema>

export const DatasetTypeCollectionOutputSchema = Schema.Struct({
  self: Schema.String,
  types: Schema.Array(DatasetTypeOutputSchema),
})

export type DatasetTypeCollectionOutput = Schema.Schema.Type<
  typeof DatasetTypeCollectionOutputSchema
>

export const DeviceOutputSchema = Schema.Struct({ code: Schema.String, description: Schema.String })

export type DeviceOutput = Schema.Schema.Type<typeof DeviceOutputSchema>

export const FamilyOutputSchema = Schema.Struct({ code: Schema.String, description: Schema.String })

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
})

export type GeoIPOutput = Schema.Schema.Type<typeof GeoIPOutputSchema>

export const GeoIPCollectionOutputSchema = Schema.Struct({
  results: Schema.Array(GeoIPOutputSchema),
  self: Schema.String,
})

export type GeoIPCollectionOutput = Schema.Schema.Type<typeof GeoIPCollectionOutputSchema>

export const ValidationErrorSchema = Schema.Struct({
  loc: Schema.Array(Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())])),
  msg: Schema.String,
  type: Schema.String,
})

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.Array(ValidationErrorSchema)),
})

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
})

export type IPAssessmentOutput = Schema.Schema.Type<typeof IPAssessmentOutputSchema>

export const IPAssessmentCollectionOutputSchema = Schema.Struct({
  results: Schema.Array(IPAssessmentOutputSchema),
  self: Schema.String,
})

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
})

export type IPListOutput = Schema.Schema.Type<typeof IPListOutputSchema>

export const IPListCollectionOutputSchema = Schema.Struct({
  addresses: Schema.Array(IPListOutputSchema),
  self: Schema.String,
})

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
).check(Schema.makeFilter((input) => ['debug'].every((key) => key in input)))

export type IPLogOutput = Schema.Schema.Type<typeof IPLogOutputSchema>

export const IPLogCollectionOutputSchema = Schema.StructWithRest(
  Schema.Struct({ logs: Schema.Array(IPLogOutputSchema), self: Schema.optionalKey(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => ['debug'].every((key) => key in input)))

export type IPLogCollectionOutput = Schema.Schema.Type<typeof IPLogCollectionOutputSchema>

export const OSOutputSchema = Schema.Struct({
  code: Schema.String,
  description: Schema.String,
  family: Schema.String,
  vendor: Schema.String,
})

export type OSOutput = Schema.Schema.Type<typeof OSOutputSchema>

export const OriginAddressStatusOutputSchema = Schema.Struct({
  address: Schema.String,
  created_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  expiry: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  log_id: Schema.optionalKey(Schema.String),
  status: Schema.String,
  updated_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type OriginAddressStatusOutput = Schema.Schema.Type<typeof OriginAddressStatusOutputSchema>

export const OriginAddressStatusCollectionOutputSchema = Schema.Struct({
  addresses: Schema.Array(OriginAddressStatusOutputSchema),
  page: Schema.Number.check(Schema.isInt()),
  page_size: Schema.Number.check(Schema.isInt()),
  self: Schema.String,
})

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
})

export type OriginClientAnalysisOutput = Schema.Schema.Type<typeof OriginClientAnalysisOutputSchema>

export const OriginClientAnalysisCollectionOutputSchema = Schema.Struct({
  data: Schema.Array(OriginClientAnalysisOutputSchema),
  from_timestamp: Schema.Number.check(Schema.isInt()),
  interval: Schema.String,
  self: Schema.String,
  to_timestamp: Schema.Number.check(Schema.isInt()),
})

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
})

export type OriginOutput = Schema.Schema.Type<typeof OriginOutputSchema>

export const OriginCollectionOutputSchema = Schema.Struct({
  origins: Schema.Array(OriginOutputSchema),
  self: Schema.String,
})

export type OriginCollectionOutput = Schema.Schema.Type<typeof OriginCollectionOutputSchema>

export const OriginCookieIdStatusOutputSchema = Schema.Struct({
  cookie_id: Schema.String,
  created_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  expiry: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  log_id: Schema.optionalKey(Schema.String),
  status: Schema.String,
  updated_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type OriginCookieIdStatusOutput = Schema.Schema.Type<typeof OriginCookieIdStatusOutputSchema>

export const OriginCookieIdStatusCollectionOutputSchema = Schema.Struct({
  cookie_ids: Schema.Array(OriginCookieIdStatusOutputSchema),
  page: Schema.Number.check(Schema.isInt()),
  page_size: Schema.Number.check(Schema.isInt()),
  self: Schema.String,
})

export type OriginCookieIdStatusCollectionOutput = Schema.Schema.Type<
  typeof OriginCookieIdStatusCollectionOutputSchema
>

export const OriginScriptsOutputSchema = Schema.Struct({
  detection: Schema.String,
  self: Schema.String,
})

export type OriginScriptsOutput = Schema.Schema.Type<typeof OriginScriptsOutputSchema>

export const OriginStatusDetailsOutputSchema = Schema.Struct({
  cardinality: Schema.Number.check(Schema.isInt()),
  description: Schema.String,
  self: Schema.String,
  status: Schema.String,
})

export type OriginStatusDetailsOutput = Schema.Schema.Type<typeof OriginStatusDetailsOutputSchema>

export const OriginStatusDetailsCollectionOutputSchema = Schema.Struct({
  list: Schema.Array(OriginStatusDetailsOutputSchema),
  self: Schema.String,
})

export type OriginStatusDetailsCollectionOutput = Schema.Schema.Type<
  typeof OriginStatusDetailsCollectionOutputSchema
>

export const OriginStatusOutputSchema = Schema.Struct({
  address: Schema.optionalKey(OriginAddressStatusOutputSchema),
  cookie_id: Schema.optionalKey(OriginCookieIdStatusOutputSchema),
  self: Schema.String,
})

export type OriginStatusOutput = Schema.Schema.Type<typeof OriginStatusOutputSchema>

export const OriginTokenOutputSchema = Schema.Struct({
  created_at: Schema.Number.check(Schema.isInt()),
  origin: Schema.String,
  region_id: Schema.String,
  self: Schema.String,
  status: Schema.Literals(['ENABLED', 'DISABLED']),
  updated_at: Schema.Number.check(Schema.isInt()),
})

export type OriginTokenOutput = Schema.Schema.Type<typeof OriginTokenOutputSchema>

export const OriginTokenCollectionOutputSchema = Schema.Struct({
  self: Schema.String,
  tokens: Schema.Array(OriginTokenOutputSchema),
})

export type OriginTokenCollectionOutput = Schema.Schema.Type<
  typeof OriginTokenCollectionOutputSchema
>

export const OriginTokenInputSchema = Schema.Struct({ origin: Schema.String })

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
})

export type OriginTrafficAnalysisOutput = Schema.Schema.Type<
  typeof OriginTrafficAnalysisOutputSchema
>

export const OriginTrafficAnalysisCollectionOutputSchema = Schema.Struct({
  data: Schema.Array(OriginTrafficAnalysisOutputSchema),
  from_timestamp: Schema.Number.check(Schema.isInt()),
  interval: Schema.String,
  self: Schema.String,
  to_timestamp: Schema.Number.check(Schema.isInt()),
})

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
})

export type PrivateAclGroupListOutput = Schema.Schema.Type<typeof PrivateAclGroupListOutputSchema>

export const PrivateAclGroupListCollectionOutputSchema = Schema.Struct({
  lists: Schema.Array(PrivateAclGroupListOutputSchema),
  self: Schema.String,
})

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
})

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
})

export type PublicAclGroupListOutput = Schema.Schema.Type<typeof PublicAclGroupListOutputSchema>

export const PublicAclGroupListCollectionOutputSchema = Schema.Struct({
  lists: Schema.Array(PublicAclGroupListOutputSchema),
  self: Schema.String,
})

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
})

export type V1ModelsSourceSourceOutput = Schema.Schema.Type<typeof V1ModelsSourceSourceOutputSchema>

export const SourceCollectionOutputSchema = Schema.Struct({
  self: Schema.String,
  sources: Schema.Array(V1ModelsSourceSourceOutputSchema),
})

export type SourceCollectionOutput = Schema.Schema.Type<typeof SourceCollectionOutputSchema>

export const SourceTimeRangeOutputSchema = Schema.Struct({
  items: Schema.Number.check(Schema.isInt()),
  lapse: Schema.Literals(['1H', '6H', '12H', '1D', '7D', '30D', '90D', '180D', '365D']),
  risk: Schema.Literals(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH']),
  score: Schema.Number.check(Schema.isInt()),
  self: Schema.String,
  source: Schema.String,
  updated_at: Schema.Number.check(Schema.isInt()),
})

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
})

export type TokenOutput = Schema.Schema.Type<typeof TokenOutputSchema>

export const TypeOutputSchema = Schema.Struct({
  code: Schema.String,
  description: Schema.String,
  type: Schema.Literals(['INTERACTIVE', 'CRAWLER', 'UNKNOWN']),
})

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
})

export type UAOutput = Schema.Schema.Type<typeof UAOutputSchema>

export const UACollectionOutputSchema = Schema.Struct({
  results: Schema.Array(UAOutputSchema),
  self: Schema.String,
})

export type UACollectionOutput = Schema.Schema.Type<typeof UACollectionOutputSchema>

export const VendorOutputSchema = Schema.Struct({ code: Schema.String, description: Schema.String })

export type VendorOutput = Schema.Schema.Type<typeof VendorOutputSchema>

export const HTTPBearerSecurityScheme = { scheme: 'bearer', type: 'http' }

export const postV1AllowlistPrivateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePostSchema),
  response: Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())),
})

export const getV1AllowlistPrivateAllHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PrivateAclGroupListCollectionOutputSchema),
})

export const getV1AllowlistPrivateAllResourceTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      resource_type: Schema.Literals([
        'cidr',
        'country',
        'continent',
        'as',
        'datacenter',
        'useragent',
      ]),
    }),
  ),
  response: Schema.toStandardSchemaV1(PrivateAclGroupListCollectionOutputSchema),
})

export const getV1AllowlistPrivateIpAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      address: Schema.Union([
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
      ]),
    }),
  ),
  response: Schema.toStandardSchemaV1(AclListCollectionOutputSchema),
})

export const getV1AllowlistPrivateAllowlistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(PrivateAclGroupListOutputSchema),
})

export const putV1AllowlistPrivateAllowlistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(
    BodyUpdatePrivateAllowlistOfTheUserV1AllowlistPrivateAllowlistIdPutSchema,
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const deleteV1AllowlistPrivateAllowlistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getV1AllowlistPrivateAllowlistIdContentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(PrivateAclListCollectionOutputSchema),
})

export const putV1AllowlistPrivateAllowlistIdContentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(
    BodyUpdatePrivateContentOfTheAllowlistOfTheUserV1AllowlistPrivateAllowlistIdContentPutSchema,
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const deleteV1AllowlistPrivateAllowlistIdContentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const putV1AllowlistPrivateAllowlistIdOriginHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(
    BodyChangeStatusOfTheOriginAllowlistV1AllowlistPrivateAllowlistIdOriginPutSchema,
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getV1AllowlistPublicAllHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PublicAclGroupListCollectionOutputSchema),
})

export const getV1AllowlistPublicAllResourceTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      resource_type: Schema.Literals([
        'cidr',
        'country',
        'continent',
        'as',
        'datacenter',
        'useragent',
      ]),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicAclGroupListCollectionOutputSchema),
})

export const getV1AllowlistPublicIpAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      address: Schema.Union([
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
      ]),
    }),
  ),
  response: Schema.toStandardSchemaV1(AclListCollectionOutputSchema),
})

export const getV1AllowlistPublicOwnedHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PublicAclGroupListCollectionOutputSchema),
})

export const getV1AllowlistPublicOwnedResourceTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      resource_type: Schema.Literals([
        'cidr',
        'country',
        'continent',
        'as',
        'datacenter',
        'useragent',
      ]),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicAclGroupListCollectionOutputSchema),
})

export const getV1AllowlistPublicAllowlistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(PublicAclGroupListOutputSchema),
})

export const putV1AllowlistPublicAllowlistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(
    BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPutSchema,
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const deleteV1AllowlistPublicAllowlistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const putV1AllowlistPublicAllowlistIdOriginHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(
    BodyChangeStatusOfTheOriginAllowlistV1AllowlistPublicAllowlistIdOriginPutSchema,
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getV1AsnIpIpAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ip_address: Schema.String })),
  response: Schema.toStandardSchemaV1(AutonomousSystemPrefixOutputSchema),
})

export const postV1AsnPrefixHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BodyQueryAsnPrefixInformationV1AsnPrefixPostSchema),
  response: Schema.toStandardSchemaV1(AutonomousSystemPrefixOutputSchema),
})

export const getV1AsnRegistryAllHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(AutonomousSystemRegistryOutputSchema)),
})

export const getV1AsnRegistryCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.Literals(['iana', 'arin', 'ripencc', 'afrinic', 'apnic', 'lacnic']),
    }),
  ),
  response: Schema.toStandardSchemaV1(AutonomousSystemRegistryOutputSchema),
})

export const getV1AsnStatusAllHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(AutonomousSystemStatusOutputSchema)),
})

export const getV1AsnStatusCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ code: Schema.Literals(['assigned', 'reserved', 'available', 'allocated']) }),
  ),
  response: Schema.toStandardSchemaV1(AutonomousSystemStatusOutputSchema),
})

export const getV1AsnNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(AutonomousSystemOutputSchema),
})

export const getV1AsnNumberPrefixesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(AutonomousSystemPrefixesOutputSchema),
})

export const postV1AssessIpHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(500),
      Schema.isUnique(),
    ),
  ),
  response: Schema.toStandardSchemaV1(IPAssessmentCollectionOutputSchema),
})

export const postV1AssessIpCsvHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      strict_parse: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            'When `true`, if any IP address entry in the file is malformed, the assessment is canceled. If `false`, the malformed IP addresses are ignored. Default is `false`.',
        }),
    }),
  ),
  form: Schema.toStandardSchemaV1(BodyAssessIpSetCsvV1AssessIpCsvPostSchema),
  response: Schema.toStandardSchemaV1(IPAssessmentCollectionOutputSchema),
})

export const getV1AssessIpIpAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ip_address: Schema.String })),
  response: Schema.toStandardSchemaV1(IPAssessmentOutputSchema),
})

export const getV1DatacenterIpIpAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ip_address: Schema.String })),
  response: Schema.toStandardSchemaV1(DatacenterPrefixOutputSchema),
})

export const postV1DatacenterPrefixHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPostSchema),
  response: Schema.toStandardSchemaV1(DatacenterPrefixOutputSchema),
})

export const getV1DatacenterDatacenterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ datacenter_id: Schema.String.check(Schema.isPattern(/^[A-Z0-9_]+/)) }),
  ),
  response: Schema.toStandardSchemaV1(DatacenterOutputSchema),
})

export const getV1DatacenterDatacenterIdPrefixesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ datacenter_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DatacenterPrefixesOutputSchema),
})

export const getV1DatasetIpHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DatasetTypeCollectionOutputSchema),
})

export const getV1DatasetIpNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ name: Schema.String.check(Schema.isPattern(/^([A-Z0-9\_]+)$/)) }),
  ),
  response: Schema.toStandardSchemaV1(DatasetTypeOutputSchema),
})

export const postV1DenylistPrivateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePostSchema),
  response: Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())),
})

export const getV1DenylistPrivateAllHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PrivateAclGroupListCollectionOutputSchema),
})

export const getV1DenylistPrivateAllResourceTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      resource_type: Schema.Literals([
        'cidr',
        'country',
        'continent',
        'as',
        'datacenter',
        'useragent',
      ]),
    }),
  ),
  response: Schema.toStandardSchemaV1(PrivateAclGroupListCollectionOutputSchema),
})

export const getV1DenylistPrivateIpAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      address: Schema.Union([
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
      ]),
    }),
  ),
  response: Schema.toStandardSchemaV1(AclListCollectionOutputSchema),
})

export const getV1DenylistPrivateDenylistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(PrivateAclGroupListOutputSchema),
})

export const putV1DenylistPrivateDenylistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(
    BodyUpdatePrivateDenylistOfTheUserV1DenylistPrivateDenylistIdPutSchema,
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const deleteV1DenylistPrivateDenylistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getV1DenylistPrivateDenylistIdContentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(PrivateAclListCollectionOutputSchema),
})

export const putV1DenylistPrivateDenylistIdContentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(
    BodyUpdatePrivateContentOfTheDenylistOfTheUserV1DenylistPrivateDenylistIdContentPutSchema,
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const deleteV1DenylistPrivateDenylistIdContentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const putV1DenylistPrivateDenylistIdOriginHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(
    BodyChangeStatusOfTheOriginDenylistV1DenylistPrivateDenylistIdOriginPutSchema,
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getV1DenylistPublicAllHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PublicAclGroupListCollectionOutputSchema),
})

export const getV1DenylistPublicAllResourceTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      resource_type: Schema.Literals([
        'cidr',
        'country',
        'continent',
        'as',
        'datacenter',
        'useragent',
      ]),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicAclGroupListCollectionOutputSchema),
})

export const getV1DenylistPublicIpAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      address: Schema.Union([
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
      ]),
    }),
  ),
  response: Schema.toStandardSchemaV1(AclListCollectionOutputSchema),
})

export const getV1DenylistPublicOwnedHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PublicAclGroupListCollectionOutputSchema),
})

export const getV1DenylistPublicOwnedResourceTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      resource_type: Schema.Literals([
        'cidr',
        'country',
        'continent',
        'as',
        'datacenter',
        'useragent',
      ]),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicAclGroupListCollectionOutputSchema),
})

export const getV1DenylistPublicDenylistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(PublicAclGroupListOutputSchema),
})

export const putV1DenylistPublicDenylistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(BodyChangeStatusOfTheDenylistV1DenylistPublicDenylistIdPutSchema),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const deleteV1DenylistPublicDenylistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const putV1DenylistPublicDenylistIdOriginHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(
    BodyChangeStatusOfTheOriginDenylistV1DenylistPublicDenylistIdOriginPutSchema,
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getV1DenylistReportedIpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      dataset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^([A-Z0-9\_]+)$/)).annotate({
          description:
            'The dataset list type to filter for. Must be uppercase, numbers and underscore',
        }),
      ),
      reported_before: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'Restricts the result displaying only the IP addresses reported before `reported_before`. It must be a UNIX timestamp in seconds.',
          }),
      ),
      reported_after: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'Restricts the result displaying only the IP addresses reported after `reported_after`. It must be a UNIX timestamp in seconds.',
          }),
      ),
      expires_before: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'Restricts the result displaying only the IP addresses that will expire before `expires_before`. It must be a UNIX timestamp in seconds greater than the current UNIX timestamp.',
          }),
      ),
      expires_after: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'Restricts the result displaying only the IP addresses that will expire after `expires_after`. It must be a UNIX timestamp in seconds greater than the current UNIX timestamp.',
          }),
      ),
      greater_than: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'Restricts the result displaying only the IP addresses reported more times than `greater_than`. It must be an integer greater than 0.',
          }),
      ),
      less_than: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'Restricts the result displaying only the IP addresses reported less times than `less_than`. It must be an integer greater than 1.',
          }),
      ),
      ip_protocol_version: Schema.Literals(['ALL', 'IPV4', 'IPV6'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('ALL')))
        .annotate({
          description:
            'Restrict the result displaying the IP protocol version requested (IPV4 or IPV6) or both (ALL). Some output formats MUST filter by IP protocol version first.',
        }),
      output_format: Schema.Literals(['JSON', 'CSV', 'AWS-WAF'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('JSON')))
        .annotate({ description: 'The output format of the datasets.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(IPListCollectionOutputSchema),
})

export const deleteV1DenylistReportedIpAllHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getV1DenylistReportedIpIpAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ip_address: Schema.String })),
  response: Schema.toStandardSchemaV1(IPListOutputSchema),
})

export const deleteV1DenylistReportedIpIpAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ip_address: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postV1GeoHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(500),
      Schema.isUnique(),
    ),
  ),
  response: Schema.toStandardSchemaV1(GeoIPCollectionOutputSchema),
})

export const postV1GeoCsvHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      strict_parse: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            'When `true`, if any IP address entry in the file is malformed, the assessment is canceled. If `false`, the malformed IP addresses are ignored. Default is `false`.',
        }),
    }),
  ),
  form: Schema.toStandardSchemaV1(BodyAssessIpSetCsvV1GeoCsvPostSchema),
  response: Schema.toStandardSchemaV1(GeoIPCollectionOutputSchema),
})

export const getV1GeoIpAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ip_address: Schema.String })),
  response: Schema.toStandardSchemaV1(GeoIPOutputSchema),
})

export const getV1LogIpIdLogchangeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      logchange_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(IPLogOutputSchema),
})

export const getV1LogIpIpAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ip_address: Schema.String.annotate({
        description: 'The IPv4 or IPv6 address to asses the risk',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      dataset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^([A-Z0-9\_]+)$/)).annotate({
          description: 'The name of the dataset to restrict the query',
        }),
      ),
      logged_after: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after this value.',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IPLogCollectionOutputSchema),
})

export const getV1OriginHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ query: Schema.String.annotate({ description: 'The origin site to query' }) }),
  ),
  response: Schema.toStandardSchemaV1(OriginOutputSchema),
})

export const putV1OriginHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BodyUpdateConfigurationOriginV1OriginPutSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV1OriginAddressesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.annotate({ description: 'The origin site to query' }),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ description: 'The page to be returned' }),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({ description: 'The number of items per page' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OriginAddressStatusCollectionOutputSchema),
})

export const getV1OriginAllHandler = defineHandler({
  response: Schema.toStandardSchemaV1(OriginCollectionOutputSchema),
})

export const getV1OriginClientAnalysisHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.annotate({ description: 'The origin site to query' }),
      interval: Schema.Literal('HOURLY').annotate({
        description: 'The data inteval to aggregate the result dataset',
      }),
      from_timestamp: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({
          description:
            'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after or equal to this value.',
        }),
      to_timestamp: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged before this value.',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OriginClientAnalysisCollectionOutputSchema),
})

export const getV1OriginCookiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.annotate({ description: 'The origin site to query' }),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ description: 'The page to be returned' }),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({ description: 'The number of items per page' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OriginCookieIdStatusCollectionOutputSchema),
})

export const getV1OriginScriptsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ query: Schema.String.annotate({ description: 'The origin site to query' }) }),
  ),
  response: Schema.toStandardSchemaV1(OriginScriptsOutputSchema),
})

export const postV1OriginStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ query: Schema.String.annotate({ description: 'The origin site to query' }) }),
  ),
  json: Schema.toStandardSchemaV1(BodyQueryOriginStatusV1OriginStatusPostSchema),
  response: Schema.toStandardSchemaV1(OriginStatusOutputSchema),
})

export const getV1OriginStatusDetailStatusIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      status_id: Schema.Literals(['pass', 'block', 'challenge', 'bypass', 'ignore']).annotate({
        description: 'The status id to query the details',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OriginStatusDetailsOutputSchema),
})

export const getV1OriginStatusDetailsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(OriginStatusDetailsCollectionOutputSchema),
})

export const getV1OriginTrafficAnalysisHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.annotate({ description: 'The origin site to query' }),
      interval: Schema.Literal('HOURLY').annotate({
        description: 'The data inteval to aggregate the result dataset',
      }),
      from_timestamp: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({
          description:
            'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after or equal to this value.',
        }),
      to_timestamp: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged before this value.',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OriginTrafficAnalysisCollectionOutputSchema),
})

export const postV1OriginTokenHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BodyQueryOriginTokenInfoV1OriginTokenPostSchema),
  response: Schema.toStandardSchemaV1(OriginTokenOutputSchema),
})

export const deleteV1OriginTokenHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BodyDeleteTokenV1OriginTokenDeleteSchema),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getV1OriginTokenAllHandler = defineHandler({
  response: Schema.toStandardSchemaV1(OriginTokenCollectionOutputSchema),
})

export const putV1OriginTokenDisableHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BodyDisableOriginTokenV1OriginTokenDisablePutSchema),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const putV1OriginTokenEnableHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BodyEnableOriginTokenV1OriginTokenEnablePutSchema),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postV1OriginTokenNewHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OriginTokenInputSchema),
  response: Schema.toStandardSchemaV1(OriginTokenOutputSchema),
})

export const getV1SourceIpHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SourceCollectionOutputSchema),
})

export const getV1SourceIpSourceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ source: Schema.String.check(Schema.isPattern(/^([A-Z0-9\_]+)$/)) }),
  ),
  response: Schema.toStandardSchemaV1(V1ModelsSourceSourceOutputSchema),
})

export const getV1SourceIpSourceRangeTimeRangeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      source: Schema.String.check(Schema.isPattern(/^([A-Z0-9\_]+)$/)),
      time_range: Schema.Literals(['1H', '6H', '12H', '1D', '7D', '30D', '90D', '180D', '365D']),
    }),
  ),
  response: Schema.toStandardSchemaV1(SourceTimeRangeOutputSchema),
})

export const getV1TokenHandler = defineHandler({
  response: Schema.toStandardSchemaV1(TokenOutputSchema),
})

export const getV1TokenActivityHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ description: 'The page to be returned' }),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({ description: 'The number of items per page' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActivityCollectionOutputSchema),
})

export const postV1UaHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(100),
      Schema.isUnique(),
    ),
  ),
  response: Schema.toStandardSchemaV1(UACollectionOutputSchema),
})

export const postV1UaCsvHandler = defineHandler({
  form: Schema.toStandardSchemaV1(BodyParseUserAgentsCsvV1UaCsvPostSchema),
  response: Schema.toStandardSchemaV1(UACollectionOutputSchema),
})

export const getV1UaDeviceCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ code: Schema.String.check(Schema.isPattern(/^[A-Z0-9_]+/)) }),
  ),
  response: Schema.toStandardSchemaV1(DeviceOutputSchema),
})

export const getV1UaFamilyCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ code: Schema.String.check(Schema.isPattern(/^[A-Z0-9_]+/)) }),
  ),
  response: Schema.toStandardSchemaV1(FamilyOutputSchema),
})

export const getV1UaOsCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ code: Schema.String.check(Schema.isPattern(/^[A-Z0-9_]+/)) }),
  ),
  response: Schema.toStandardSchemaV1(OSOutputSchema),
})

export const getV1UaTypeCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ code: Schema.String.check(Schema.isPattern(/^[A-Z0-9_]+/)) }),
  ),
  response: Schema.toStandardSchemaV1(TypeOutputSchema),
})

export const getV1UaVendorCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ code: Schema.String.check(Schema.isPattern(/^[A-Z0-9_]+/)) }),
  ),
  response: Schema.toStandardSchemaV1(VendorOutputSchema),
})

export const getV1UaUserAgentUrlencodedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_agent_urlencoded: Schema.String })),
  response: Schema.toStandardSchemaV1(UAOutputSchema),
})
