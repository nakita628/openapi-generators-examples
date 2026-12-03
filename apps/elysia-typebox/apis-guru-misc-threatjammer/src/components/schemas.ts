import { t } from 'elysia'

export const AclGroupOriginOutputSchema = t.Object(
  {
    created_at: t.Integer({ maximum: 9007199254740991, title: 'Created At' }),
    origin: t.String({ title: 'Origin' }),
    self: t.String({ title: 'Self' }),
    status: t.UnionEnum(['INACTIVE', 'ACTIVE', 'EXPIRED'], { title: 'Status', default: undefined }),
    updated_at: t.Integer({ maximum: 9007199254740991, title: 'Updated At' }),
  },
  { title: 'AclGroupOriginOutput' },
)

export const AclGroupOriginCollectionOutputSchema = t.Object(
  {
    lists: t.Array(AclGroupOriginOutputSchema, { title: 'Lists' }),
    self: t.String({ title: 'Self' }),
  },
  { title: 'AclGroupOriginCollectionOutput' },
)

export const AclListCollectionOutputSchema = t.Object(
  {
    asns: t.Optional(t.Array(t.String(), { title: 'Asns', default: [] })),
    cidrs: t.Optional(t.Array(t.String(), { title: 'Cidrs', default: [] })),
    continents: t.Optional(t.Array(t.String(), { title: 'Continents', default: [] })),
    countries: t.Optional(t.Array(t.String(), { title: 'Countries', default: [] })),
    datacenters: t.Optional(t.Array(t.String(), { title: 'Datacenters', default: [] })),
    reported: t.Optional(t.Array(t.String(), { title: 'Reported' })),
    self: t.String({ title: 'Self' }),
  },
  { title: 'AclListCollectionOutput' },
)

export const V1ModelsTokenSourceOutputSchema = t.Object(
  {
    address: t.String({ title: 'Address' }),
    body: t.String({ title: 'Body' }),
    method: t.String({ title: 'Method' }),
    status_code: t.Integer({ maximum: 9007199254740991, title: 'Status Code' }),
    ua_string: t.String({ title: 'Ua String' }),
    uri: t.String({ title: 'Uri' }),
  },
  { title: 'SourceOutput' },
)

export const ActivityOutputSchema = t.Object(
  {
    created_at: t.Integer({ maximum: 9007199254740991, title: 'Created At' }),
    data: t.Object({}, { title: 'Data' }),
    description: t.String({ title: 'Description' }),
    event: t.String({ title: 'Event' }),
    self: t.String({ title: 'Self' }),
    source: V1ModelsTokenSourceOutputSchema,
  },
  { title: 'ActivityOutput' },
)

export const ActivityCollectionOutputSchema = t.Object(
  {
    activities: t.Array(ActivityOutputSchema, { title: 'Activities' }),
    page: t.Integer({ maximum: 9007199254740991, title: 'Page' }),
    page_size: t.Integer({ maximum: 9007199254740991, title: 'Page Size' }),
    self: t.String({ title: 'Self' }),
  },
  { title: 'ActivityCollectionOutput' },
)

export const AutonomousSystemOutputSchema = t.Object(
  {
    country_code: t.UnionEnum(
      [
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
      ],
      { title: 'Country Code', default: undefined },
    ),
    description: t.Optional(t.String({ title: 'Description' })),
    name: t.String({ title: 'Name' }),
    prefixes: t.String({ title: 'Prefixes' }),
    registry: t.String({ title: 'Registry' }),
    registry_date: t.Optional(
      t.String({ pattern: '^(\\d{4})(\\d{2})(\\d{2})$', title: 'Registry Date' }),
    ),
    risk: t.Optional(
      t.UnionEnum(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH'], { title: 'Risk', default: undefined }),
    ),
    score: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Score' })),
    self: t.Optional(t.String({ title: 'Self' })),
    status: t.String({ title: 'Status' }),
  },
  { title: 'AutonomousSystemOutput' },
)

export const AutonomousSystemPrefixOutputSchema = t.Object(
  {
    asn: t.Optional(t.String({ title: 'Asn' })),
    description: t.String({ title: 'Description' }),
    mantainer: t.String({ title: 'Mantainer' }),
    object_type: t.String({ title: 'Object Type' }),
    registry_date: t.Optional(
      t.String({ pattern: '^(\\d{4})(\\d{2})(\\d{2})$', title: 'Registry Date' }),
    ),
    registry_status: t.Optional(t.String({ title: 'Registry Status' })),
    risk: t.Optional(
      t.UnionEnum(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH'], { title: 'Risk', default: undefined }),
    ),
    score: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Score' })),
    self: t.Optional(t.String({ title: 'Self' })),
  },
  {
    title: 'AutonomousSystemPrefixOutput',
    description: 'AutonomousSystemPrefixResponse class to return the information to the user',
  },
)

export const AutonomousSystemPrefixesOutputSchema = t.Object(
  {
    asn: t.Optional(t.String({ title: 'Asn' })),
    prefixes_v4: t.Array(AutonomousSystemPrefixOutputSchema, { title: 'Prefixes V4' }),
    prefixes_v6: t.Array(AutonomousSystemPrefixOutputSchema, { title: 'Prefixes V6' }),
    self: t.String({ title: 'Self' }),
  },
  { title: 'AutonomousSystemPrefixesOutput' },
)

export const AutonomousSystemRegistryOutputSchema = t.Object(
  {
    code: t.String({ title: 'Code' }),
    name: t.String({ title: 'Name' }),
    self: t.String({ title: 'Self' }),
  },
  { title: 'AutonomousSystemRegistryOutput', description: 'The Registry information' },
)

export const AutonomousSystemStatusOutputSchema = t.Object(
  {
    code: t.String({ title: 'Code' }),
    name: t.String({ title: 'Name' }),
    self: t.String({ title: 'Self' }),
  },
  { title: 'AutonomousSystemStatusOutput', description: 'The Status information' },
)

export const BodyAssessIpSetCsvV1AssessIpCsvPostSchema = t.Object(
  {
    csv_file: t.File({
      title: 'CSV File upload',
      description: 'The CSV file with the IP addresses',
    }),
  },
  { title: 'Body_assess_ip_set_csv_v1_assess_ip_csv_post' },
)

export const BodyAssessIpSetCsvV1GeoCsvPostSchema = t.Object(
  {
    csv_file: t.File({
      title: 'CSV File upload',
      description: 'The CSV file with the IP addresses',
    }),
  },
  { title: 'Body_assess_ip_set_csv_v1_geo_csv_post' },
)

export const BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPutSchema = t.Object(
  {
    status: t.UnionEnum(['ACTIVE', 'INACTIVE'], {
      title: 'Status of the list',
      description: 'The status of the list. ACTIVE or INACTIVE',
      default: undefined,
    }),
  },
  { title: 'Body_change_status_of_the_allowlist_v1_allowlist_public__allowlist_id__put' },
)

export const BodyChangeStatusOfTheDenylistV1DenylistPublicDenylistIdPutSchema = t.Object(
  {
    status: t.UnionEnum(['ACTIVE', 'INACTIVE'], {
      title: 'Status of the list',
      description: 'The status of the list. ACTIVE or INACTIVE',
      default: undefined,
    }),
  },
  { title: 'Body_change_status_of_the_denylist_v1_denylist_public__denylist_id__put' },
)

export const BodyChangeStatusOfTheOriginAllowlistV1AllowlistPrivateAllowlistIdOriginPutSchema =
  t.Object(
    {
      origin: t.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2083,
        title: 'Protocol and domain',
        description: 'The protocol and domain of the origin to change the status',
      }),
      status: t.UnionEnum(['ACTIVE', 'INACTIVE', 'DELETED'], {
        title: 'Status of the list',
        description: 'The status of the list. ACTIVE, INACTIVE, DELETED',
        default: undefined,
      }),
    },
    {
      title:
        'Body_change_status_of_the_origin_allowlist_v1_allowlist_private__allowlist_id__origin_put',
    },
  )

export const BodyChangeStatusOfTheOriginAllowlistV1AllowlistPublicAllowlistIdOriginPutSchema =
  t.Object(
    {
      origin: t.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2083,
        title: 'Protocol and domain',
        description: 'The protocol and domain of the origin to change the status',
      }),
      status: t.UnionEnum(['ACTIVE', 'INACTIVE', 'DELETED'], {
        title: 'Status of the list',
        description: 'The status of the list. ACTIVE, INACTIVE, DELETED',
        default: undefined,
      }),
    },
    {
      title:
        'Body_change_status_of_the_origin_allowlist_v1_allowlist_public__allowlist_id__origin_put',
    },
  )

export const BodyChangeStatusOfTheOriginDenylistV1DenylistPrivateDenylistIdOriginPutSchema =
  t.Object(
    {
      origin: t.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2083,
        title: 'Protocol and domain',
        description: 'The protocol and domain of the origin to change the status',
      }),
      status: t.UnionEnum(['ACTIVE', 'INACTIVE', 'DELETED'], {
        title: 'Status of the list',
        description: 'The status of the list. ACTIVE, INACTIVE, DELETED',
        default: undefined,
      }),
    },
    {
      title:
        'Body_change_status_of_the_origin_denylist_v1_denylist_private__denylist_id__origin_put',
    },
  )

export const BodyChangeStatusOfTheOriginDenylistV1DenylistPublicDenylistIdOriginPutSchema =
  t.Object(
    {
      origin: t.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2083,
        title: 'Protocol and domain',
        description: 'The protocol and domain of the origin to change the status',
      }),
      status: t.UnionEnum(['ACTIVE', 'INACTIVE', 'DELETED'], {
        title: 'Status of the list',
        description: 'The status of the list. ACTIVE, INACTIVE, DELETED',
        default: undefined,
      }),
    },
    {
      title:
        'Body_change_status_of_the_origin_denylist_v1_denylist_public__denylist_id__origin_put',
    },
  )

export const PrivateAclGroupListInputSchema = t.Object(
  {
    description: t.String({ title: 'Description' }),
    name: t.String({ title: 'Name' }),
    resource_type: t.UnionEnum(
      ['UNKNOWN', 'CIDR', 'COUNTRY', 'CONTINENT', 'AS', 'DATACENTER', 'USERAGENT'],
      { title: 'Resource Type', default: undefined },
    ),
    tags: t.Array(t.String({ pattern: '^[A-Z0-9]+(?:-[A-Z0-9]+)*$' }), { title: 'Tags' }),
    ttl: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Ttl' })),
  },
  { title: 'PrivateAclGroupListInput' },
)

export const BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePostSchema = t.Object(
  { payload: PrivateAclGroupListInputSchema },
  { title: 'Body_create_private_allowlist_of_the_user_v1_allowlist_private_post' },
)

export const BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePostSchema = t.Object(
  { payload: PrivateAclGroupListInputSchema },
  { title: 'Body_create_private_denylist_of_the_user_v1_denylist_private_post' },
)

export const BodyDeleteTokenV1OriginTokenDeleteSchema = t.Object(
  { origin_token_id: t.String({ title: 'Origin Token Id' }) },
  { title: 'Body_delete_token_v1_origin_token_delete' },
)

export const BodyDisableOriginTokenV1OriginTokenDisablePutSchema = t.Object(
  { origin_token_id: t.String({ title: 'Origin Token Id' }) },
  { title: 'Body_disable_origin_token_v1_origin_token_disable_put' },
)

export const BodyEnableOriginTokenV1OriginTokenEnablePutSchema = t.Object(
  { origin_token_id: t.String({ title: 'Origin Token Id' }) },
  { title: 'Body_enable_origin_token_v1_origin_token_enable_put' },
)

export const BodyParseUserAgentsCsvV1UaCsvPostSchema = t.Object(
  {
    csv_file: t.File({
      title: 'CSV File upload',
      description: 'The CSV file with the User Agents to parse',
    }),
  },
  { title: 'Body_parse_user_agents_csv_v1_ua_csv_post' },
)

export const BodyQueryAsnPrefixInformationV1AsnPrefixPostSchema = t.Object(
  { prefix: t.String({ title: 'Prefix' }) },
  { title: 'Body_query_asn_prefix_information_v1_asn_prefix_post' },
)

export const BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPostSchema = t.Object(
  { prefix: t.String({ title: 'Prefix' }) },
  { title: 'Body_query_datacenter_prefix_information_v1_datacenter_prefix_post' },
)

export const BodyQueryOriginStatusV1OriginStatusPostSchema = t.Object(
  {
    address: t.Optional(
      t.Union([t.String({ format: 'ipv4' }), t.String({ format: 'ipv6' })], {
        title: 'IP address',
        description: 'The IP address to query the status',
      }),
    ),
    cookie_id: t.Optional(
      t.String({
        format: 'uuid',
        title: 'Cookie ID',
        description: 'The cookie id to query the status',
      }),
    ),
  },
  { title: 'Body_query_origin_status_v1_origin_status_post' },
)

export const BodyQueryOriginTokenInfoV1OriginTokenPostSchema = t.Object(
  { origin_token_id: t.String({ title: 'Origin Token Id' }) },
  { title: 'Body_query_origin_token_info_v1_origin_token_post' },
)

export const BodyUpdateConfigurationOriginV1OriginPutSchema = t.Object(
  {
    config: t.Optional(
      t.Object(
        {},
        {
          title: 'Configuration',
          description: 'The configuration information to store in the origin.',
        },
      ),
    ),
    origin: t.String({
      title: 'Origin',
      description: 'The origin site to modify the configruation',
    }),
  },
  { title: 'Body_update_configuration_origin_v1_origin_put' },
)

export const BodyUpdatePrivateAllowlistOfTheUserV1AllowlistPrivateAllowlistIdPutSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        title: 'Description of the list',
        description: 'The human readable full description of the list',
      }),
    ),
    name: t.Optional(t.String({ title: 'Name of the list', description: 'The name of the list' })),
    tags: t.Optional(
      t.Array(t.String({ pattern: '^[A-Z0-9]+(?:-[A-Z0-9]+)*$' }), {
        title: 'Taxonomies of the list',
        description: 'The list of tags to associate with the list',
      }),
    ),
    ttl: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Expiry time',
        description: 'Optional. The Time To Live (TTL) of a resource in the list in seconds.',
      }),
    ),
  },
  { title: 'Body_update_private_allowlist_of_the_user_v1_allowlist_private__allowlist_id__put' },
)

export const BodyUpdatePrivateContentOfTheAllowlistOfTheUserV1AllowlistPrivateAllowlistIdContentPutSchema =
  t.Object(
    {
      append: t.Optional(
        t.Array(t.String(), {
          title: 'List of resources to append',
          description: 'The name of the resources to append to the allowlist',
        }),
      ),
      remove: t.Optional(
        t.Array(t.String(), {
          title: 'List of resources to remove',
          description: 'The name of the resources to remove from the allowlist',
        }),
      ),
    },
    {
      title:
        'Body_update_private_content_of_the_allowlist_of_the_user_v1_allowlist_private__allowlist_id__content_put',
    },
  )

export const BodyUpdatePrivateContentOfTheDenylistOfTheUserV1DenylistPrivateDenylistIdContentPutSchema =
  t.Object(
    {
      append: t.Optional(
        t.Array(t.String(), {
          title: 'List of resources to append',
          description: 'The name of the resources to append to the denylist',
        }),
      ),
      remove: t.Optional(
        t.Array(t.String(), {
          title: 'List of resources to remove',
          description: 'The name of the resources to remove from the denylist',
        }),
      ),
    },
    {
      title:
        'Body_update_private_content_of_the_denylist_of_the_user_v1_denylist_private__denylist_id__content_put',
    },
  )

export const BodyUpdatePrivateDenylistOfTheUserV1DenylistPrivateDenylistIdPutSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        title: 'Description of the list',
        description: 'The human readable full description of the list',
      }),
    ),
    name: t.Optional(t.String({ title: 'Name of the list', description: 'The name of the list' })),
    tags: t.Optional(
      t.Array(t.String({ pattern: '^[A-Z0-9]+(?:-[A-Z0-9]+)*$' }), {
        title: 'Taxonomies of the list',
        description: 'The list of tags to associate with the list',
      }),
    ),
    ttl: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Expiry time',
        description: 'Optional. The Time To Live (TTL) of a resource in the list in seconds.',
      }),
    ),
  },
  { title: 'Body_update_private_denylist_of_the_user_v1_denylist_private__denylist_id__put' },
)

export const DatacenterOutputSchema = t.Object(
  {
    asn: t.String({ title: 'Asn' }),
    description: t.Optional(t.String({ title: 'Description' })),
    name: t.String({ title: 'Name' }),
    prefixes: t.String({ title: 'Prefixes' }),
    risk: t.Optional(
      t.UnionEnum(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH'], { title: 'Risk', default: undefined }),
    ),
    score: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Score' })),
    self: t.String({ title: 'Self' }),
    source: t.String({ title: 'Source' }),
    status: t.Optional(
      t.UnionEnum(['disabled', 'enabled'], { title: 'Status', default: 'enabled' }),
    ),
  },
  { title: 'DatacenterOutput' },
)

export const DatacenterPrefixOutputSchema = t.Object(
  {
    datacenter: t.String({ title: 'Datacenter' }),
    ip_abuse_total: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Ip Abuse Total', default: 0 }),
    ),
    max_score: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Max Score', default: 0 })),
    min_score: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Min Score', default: 0 })),
    risk: t.Optional(
      t.UnionEnum(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH'], { title: 'Risk', default: undefined }),
    ),
    score: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Score' })),
    self: t.Optional(t.String({ title: 'Self' })),
  },
  { title: 'DatacenterPrefixOutput' },
)

export const DatacenterPrefixesOutputSchema = t.Object(
  {
    prefixes_v4: t.Array(DatacenterPrefixOutputSchema, { title: 'Prefixes V4' }),
    prefixes_v6: t.Array(DatacenterPrefixOutputSchema, { title: 'Prefixes V6' }),
    self: t.String({ title: 'Self' }),
  },
  { title: 'DatacenterPrefixesOutput' },
)

export const DatasetTypeOutputSchema = t.Object(
  {
    description: t.String({ title: 'Description' }),
    items: t.Integer({ maximum: 9007199254740991, title: 'Items' }),
    name: t.String({ title: 'Name' }),
    self: t.String({ title: 'Self' }),
    status: t.UnionEnum(['ENABLED', 'DISABLED'], { title: 'Status', default: undefined }),
    type: t.UnionEnum(['ip', 'domain'], { title: 'Type', default: undefined }),
  },
  { title: 'DatasetTypeOutput', description: 'The Status information' },
)

export const DatasetTypeCollectionOutputSchema = t.Object(
  {
    self: t.String({ title: 'Self' }),
    types: t.Array(DatasetTypeOutputSchema, { title: 'Types' }),
  },
  { title: 'DatasetTypeCollectionOutput' },
)

export const DeviceOutputSchema = t.Object(
  { code: t.String({ title: 'Code' }), description: t.String({ title: 'Description' }) },
  { title: 'DeviceOutput' },
)

export const FamilyOutputSchema = t.Object(
  { code: t.String({ title: 'Code' }), description: t.String({ title: 'Description' }) },
  { title: 'FamilyOutput' },
)

export const GeoIPOutputSchema = t.Object(
  {
    accuracy_radius: t.Number({ title: 'Accuracy Radius' }),
    asn_country_iso_code: t.String({ title: 'Asn Country Iso Code' }),
    city_geoname_code: t.Integer({ maximum: 9007199254740991, title: 'City Geoname Code' }),
    city_name: t.String({ title: 'City Name' }),
    continent_code: t.String({ title: 'Continent Code' }),
    country_iso_code: t.String({ title: 'Country Iso Code' }),
    hostnames: t.Array(t.String(), { title: 'Hostnames' }),
    latitude: t.Number({ title: 'Latitude' }),
    longitude: t.Number({ title: 'Longitude' }),
    postal_code: t.String({ title: 'Postal Code' }),
    region_geoname_code: t.Integer({ maximum: 9007199254740991, title: 'Region Geoname Code' }),
    region_name: t.String({ title: 'Region Name' }),
    self: t.Optional(t.String({ title: 'Self' })),
    time_zone: t.String({ title: 'Time Zone' }),
  },
  { title: 'GeoIPOutput' },
)

export const GeoIPCollectionOutputSchema = t.Object(
  { results: t.Array(GeoIPOutputSchema, { title: 'Results' }), self: t.String({ title: 'Self' }) },
  { title: 'GeoIPCollectionOutput' },
)

export const ValidationErrorSchema = t.Object(
  {
    loc: t.Array(t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })]), {
      title: 'Location',
    }),
    msg: t.String({ title: 'Message' }),
    type: t.String({ title: 'Error Type' }),
  },
  { title: 'ValidationError' },
)

export const HTTPValidationErrorSchema = t.Object(
  { detail: t.Optional(t.Array(ValidationErrorSchema, { title: 'Detail' })) },
  { title: 'HTTPValidationError' },
)

export const IPAssessmentOutputSchema = t.Object(
  {
    allowlisted: t.String({ title: 'Allowlisted' }),
    asn: t.String({ title: 'Asn' }),
    asn_prefix: t.String({ title: 'Asn Prefix' }),
    datacenter: t.String({ title: 'Datacenter' }),
    datacenter_prefix: t.String({ title: 'Datacenter Prefix' }),
    datasets: t.Array(t.String(), { title: 'Datasets' }),
    denylisted: t.String({ title: 'Denylisted' }),
    first_appearance: t.Array(t.String(), { title: 'First Appearance' }),
    last_appearance: t.Array(t.String(), { title: 'Last Appearance' }),
    reason: t.String({ title: 'Reason' }),
    risk: t.UnionEnum(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH'], { title: 'Risk', default: undefined }),
    score: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Score' })),
    self: t.Optional(t.String({ title: 'Self' })),
    sources: t.Array(t.String(), { title: 'Sources' }),
  },
  { title: 'IPAssessmentOutput' },
)

export const IPAssessmentCollectionOutputSchema = t.Object(
  {
    results: t.Array(IPAssessmentOutputSchema, { title: 'Results' }),
    self: t.String({ title: 'Self' }),
  },
  { title: 'IPAssessmentCollectionOutput' },
)

export const IPListOutputSchema = t.Object(
  {
    dataset: t.String({ title: 'Dataset' }),
    expiry: t.Integer({ maximum: 9007199254740991, title: 'Expiry' }),
    last_report: t.Integer({ maximum: 9007199254740991, title: 'Last Report' }),
    protocol: t.UnionEnum(['ALL', 'IPV4', 'IPV6'], { title: 'Protocol', default: undefined }),
    self: t.String({ title: 'Self' }),
    tags: t.Optional(
      t.Array(t.String({ pattern: '^[A-Z0-9]+(?:-[A-Z0-9]+)*$' }), { title: 'Tags' }),
    ),
    total_reports: t.Integer({ maximum: 9007199254740991, title: 'Total Reports' }),
  },
  { title: 'IPListOutput' },
)

export const IPListCollectionOutputSchema = t.Object(
  {
    addresses: t.Array(IPListOutputSchema, { title: 'Addresses' }),
    self: t.String({ title: 'Self' }),
  },
  { title: 'IPListCollectionOutput' },
)

export const IPLogOutputSchema = t.Object(
  {
    action: t.UnionEnum(['ADD', 'DELETE'], { title: 'Action', default: undefined }),
    cidr: t.Optional(t.String({ title: 'Cidr' })),
    dataset: t.String({ title: 'Dataset' }),
    lapse: t.UnionEnum(['1H', '6H', '12H', '1D', '7D', '30D', '90D', '180D', '365D'], {
      title: 'Lapse',
      default: undefined,
    }),
    risk: t.UnionEnum(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH'], { title: 'Risk', default: undefined }),
    score: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Score' })),
    self: t.Optional(t.String({ title: 'Self' })),
    source: t.String({ title: 'Source' }),
    timestamp: t.Integer({ maximum: 9007199254740991, title: 'Timestamp' }),
  },
  { title: 'IPLogOutput' },
)

export const IPLogCollectionOutputSchema = t.Object(
  {
    logs: t.Array(IPLogOutputSchema, { title: 'Logs' }),
    self: t.Optional(t.String({ title: 'Self' })),
  },
  { title: 'IPLogCollectionOutput' },
)

export const OSOutputSchema = t.Object(
  {
    code: t.String({ title: 'Code' }),
    description: t.String({ title: 'Description' }),
    family: t.String({ title: 'Family' }),
    vendor: t.String({ title: 'Vendor' }),
  },
  { title: 'OSOutput' },
)

export const OriginAddressStatusOutputSchema = t.Object(
  {
    address: t.String({ title: 'Address' }),
    created_at: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Created At' })),
    expiry: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Expiry' })),
    log_id: t.Optional(t.String({ title: 'Log Id' })),
    status: t.String({ title: 'Status' }),
    updated_at: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Updated At' })),
  },
  { title: 'OriginAddressStatusOutput' },
)

export const OriginAddressStatusCollectionOutputSchema = t.Object(
  {
    addresses: t.Array(OriginAddressStatusOutputSchema, { title: 'Addresses' }),
    page: t.Integer({ maximum: 9007199254740991, title: 'Page' }),
    page_size: t.Integer({ maximum: 9007199254740991, title: 'Page Size' }),
    self: t.String({ title: 'Self' }),
  },
  { title: 'OriginAddressStatusCollectionOutput' },
)

export const OriginClientAnalysisOutputSchema = t.Object(
  {
    client_browser: t.Integer({ maximum: 9007199254740991, title: 'Client Browser' }),
    client_crawler: t.Integer({ maximum: 9007199254740991, title: 'Client Crawler' }),
    client_email: t.Integer({ maximum: 9007199254740991, title: 'Client Email' }),
    client_library: t.Integer({ maximum: 9007199254740991, title: 'Client Library' }),
    client_mobile_browser: t.Integer({ maximum: 9007199254740991, title: 'Client Mobile Browser' }),
    client_multimedia_player: t.Integer({
      maximum: 9007199254740991,
      title: 'Client Multimedia Player',
    }),
    client_offline_browser: t.Integer({
      maximum: 9007199254740991,
      title: 'Client Offline Browser',
    }),
    client_total: t.Integer({ maximum: 9007199254740991, title: 'Client Total' }),
    client_ua_anonymizer: t.Integer({ maximum: 9007199254740991, title: 'Client Ua Anonymizer' }),
    client_unrecognized: t.Integer({ maximum: 9007199254740991, title: 'Client Unrecognized' }),
    client_validator: t.Integer({ maximum: 9007199254740991, title: 'Client Validator' }),
    client_wap_browser: t.Integer({ maximum: 9007199254740991, title: 'Client Wap Browser' }),
    crawler_feed_fetcher: t.Integer({ maximum: 9007199254740991, title: 'Crawler Feed Fetcher' }),
    crawler_link_checker: t.Integer({ maximum: 9007199254740991, title: 'Crawler Link Checker' }),
    crawler_marketing: t.Integer({ maximum: 9007199254740991, title: 'Crawler Marketing' }),
    crawler_screenshot_creator: t.Integer({
      maximum: 9007199254740991,
      title: 'Crawler Screenshot Creator',
    }),
    crawler_search_engine_bot: t.Integer({
      maximum: 9007199254740991,
      title: 'Crawler Search Engine Bot',
    }),
    crawler_site_monitor: t.Integer({ maximum: 9007199254740991, title: 'Crawler Site Monitor' }),
    crawler_speed_tester: t.Integer({ maximum: 9007199254740991, title: 'Crawler Speed Tester' }),
    crawler_tool: t.Integer({ maximum: 9007199254740991, title: 'Crawler Tool' }),
    crawler_total: t.Integer({ maximum: 9007199254740991, title: 'Crawler Total' }),
    crawler_uncategorised: t.Integer({ maximum: 9007199254740991, title: 'Crawler Uncategorised' }),
    crawler_unrecognized: t.Integer({ maximum: 9007199254740991, title: 'Crawler Unrecognized' }),
    crawler_virus_scanner: t.Integer({ maximum: 9007199254740991, title: 'Crawler Virus Scanner' }),
    crawler_vulnerability_scanner: t.Integer({
      maximum: 9007199254740991,
      title: 'Crawler Vulnerability Scanner',
    }),
    crawler_web_scraper: t.Integer({ maximum: 9007199254740991, title: 'Crawler Web Scraper' }),
    timestamp: t.Integer({ maximum: 9007199254740991, title: 'Timestamp' }),
    total: t.Integer({ maximum: 9007199254740991, title: 'Total' }),
  },
  { title: 'OriginClientAnalysisOutput' },
)

export const OriginClientAnalysisCollectionOutputSchema = t.Object(
  {
    data: t.Array(OriginClientAnalysisOutputSchema, { title: 'Data' }),
    from_timestamp: t.Integer({ maximum: 9007199254740991, title: 'From Timestamp' }),
    interval: t.String({ title: 'Interval' }),
    self: t.String({ title: 'Self' }),
    to_timestamp: t.Integer({ maximum: 9007199254740991, title: 'To Timestamp' }),
  },
  { title: 'OriginClientAnalysisCollectionOutput' },
)

export const OriginOutputSchema = t.Object(
  {
    actions: t.String({ title: 'Actions' }),
    addresses: t.String({ title: 'Addresses' }),
    config: t.Object({}, { title: 'Config' }),
    cookies: t.String({ title: 'Cookies' }),
    created_at: t.Integer({ maximum: 9007199254740991, title: 'Created At' }),
    logs: t.String({ title: 'Logs' }),
    origin: t.String({ title: 'Origin' }),
    scripts: t.String({ title: 'Scripts' }),
    self: t.String({ title: 'Self' }),
    status: t.UnionEnum(['ENABLED', 'DISABLED'], { title: 'Status', default: undefined }),
    token: t.String({ title: 'Token' }),
    updated_at: t.Integer({ maximum: 9007199254740991, title: 'Updated At' }),
  },
  { title: 'OriginOutput' },
)

export const OriginCollectionOutputSchema = t.Object(
  { origins: t.Array(OriginOutputSchema, { title: 'Origins' }), self: t.String({ title: 'Self' }) },
  { title: 'OriginCollectionOutput' },
)

export const OriginCookieIdStatusOutputSchema = t.Object(
  {
    cookie_id: t.String({ title: 'Cookie Id' }),
    created_at: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Created At' })),
    expiry: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Expiry' })),
    log_id: t.Optional(t.String({ title: 'Log Id' })),
    status: t.String({ title: 'Status' }),
    updated_at: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Updated At' })),
  },
  { title: 'OriginCookieIdStatusOutput' },
)

export const OriginCookieIdStatusCollectionOutputSchema = t.Object(
  {
    cookie_ids: t.Array(OriginCookieIdStatusOutputSchema, { title: 'Cookie Ids' }),
    page: t.Integer({ maximum: 9007199254740991, title: 'Page' }),
    page_size: t.Integer({ maximum: 9007199254740991, title: 'Page Size' }),
    self: t.String({ title: 'Self' }),
  },
  { title: 'OriginCookieIdStatusCollectionOutput' },
)

export const OriginScriptsOutputSchema = t.Object(
  { detection: t.String({ title: 'Detection' }), self: t.String({ title: 'Self' }) },
  { title: 'OriginScriptsOutput' },
)

export const OriginStatusDetailsOutputSchema = t.Object(
  {
    cardinality: t.Integer({ maximum: 9007199254740991, title: 'Cardinality' }),
    description: t.String({ title: 'Description' }),
    self: t.String({ title: 'Self' }),
    status: t.String({ title: 'Status' }),
  },
  { title: 'OriginStatusDetailsOutput' },
)

export const OriginStatusDetailsCollectionOutputSchema = t.Object(
  {
    list: t.Array(OriginStatusDetailsOutputSchema, { title: 'List' }),
    self: t.String({ title: 'Self' }),
  },
  { title: 'OriginStatusDetailsCollectionOutput' },
)

export const OriginStatusOutputSchema = t.Object(
  {
    address: t.Optional(OriginAddressStatusOutputSchema),
    cookie_id: t.Optional(OriginCookieIdStatusOutputSchema),
    self: t.String({ title: 'Self' }),
  },
  { title: 'OriginStatusOutput' },
)

export const OriginTokenOutputSchema = t.Object(
  {
    created_at: t.Integer({ maximum: 9007199254740991, title: 'Created At' }),
    origin: t.String({ title: 'Origin' }),
    region_id: t.String({ title: 'Region Id' }),
    self: t.String({ title: 'Self' }),
    status: t.UnionEnum(['ENABLED', 'DISABLED'], { title: 'Status', default: undefined }),
    updated_at: t.Integer({ maximum: 9007199254740991, title: 'Updated At' }),
  },
  { title: 'OriginTokenOutput' },
)

export const OriginTokenCollectionOutputSchema = t.Object(
  {
    self: t.String({ title: 'Self' }),
    tokens: t.Array(OriginTokenOutputSchema, { title: 'Tokens' }),
  },
  { title: 'OriginTokenCollectionOutput' },
)

export const OriginTokenInputSchema = t.Object(
  { origin: t.String({ title: 'Origin' }) },
  { title: 'OriginTokenInput' },
)

export const OriginTrafficAnalysisOutputSchema = t.Object(
  {
    asn_risky: t.Integer({ maximum: 9007199254740991, title: 'Asn Risky' }),
    bots: t.Integer({ maximum: 9007199254740991, title: 'Bots' }),
    datacenters: t.Integer({ maximum: 9007199254740991, title: 'Datacenters' }),
    denylists: t.Integer({ maximum: 9007199254740991, title: 'Denylists' }),
    network_country_mismatches: t.Integer({
      maximum: 9007199254740991,
      title: 'Network Country Mismatches',
    }),
    score_high: t.Integer({ maximum: 9007199254740991, title: 'Score High' }),
    timestamp: t.Integer({ maximum: 9007199254740991, title: 'Timestamp' }),
    total: t.Integer({ maximum: 9007199254740991, title: 'Total' }),
    webdrivers: t.Integer({ maximum: 9007199254740991, title: 'Webdrivers' }),
  },
  { title: 'OriginTrafficAnalysisOutput' },
)

export const OriginTrafficAnalysisCollectionOutputSchema = t.Object(
  {
    data: t.Array(OriginTrafficAnalysisOutputSchema, { title: 'Data' }),
    from_timestamp: t.Integer({ maximum: 9007199254740991, title: 'From Timestamp' }),
    interval: t.String({ title: 'Interval' }),
    self: t.String({ title: 'Self' }),
    to_timestamp: t.Integer({ maximum: 9007199254740991, title: 'To Timestamp' }),
  },
  { title: 'OriginTrafficAnalysisCollectionOutput' },
)

export const PrivateAclGroupListOutputSchema = t.Object(
  {
    content: t.String({ title: 'Content' }),
    created_at: t.Integer({ maximum: 9007199254740991, title: 'Created At' }),
    description: t.String({ title: 'Description' }),
    list_type: t.UnionEnum(['UNKNOWN', 'ALLOW', 'DENY'], {
      title: 'List Type',
      default: undefined,
    }),
    name: t.String({ title: 'Name' }),
    origins: t.Optional(AclGroupOriginCollectionOutputSchema),
    resource_type: t.UnionEnum(
      ['UNKNOWN', 'CIDR', 'COUNTRY', 'CONTINENT', 'AS', 'DATACENTER', 'USERAGENT'],
      { title: 'Resource Type', default: undefined },
    ),
    self: t.String({ title: 'Self' }),
    tags: t.Array(t.String({ pattern: '^[A-Z0-9]+(?:-[A-Z0-9]+)*$' }), { title: 'Tags' }),
    ttl: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Ttl' })),
    updated_at: t.Integer({ maximum: 9007199254740991, title: 'Updated At' }),
  },
  { title: 'PrivateAclGroupListOutput' },
)

export const PrivateAclGroupListCollectionOutputSchema = t.Object(
  {
    lists: t.Array(PrivateAclGroupListOutputSchema, { title: 'Lists' }),
    self: t.String({ title: 'Self' }),
  },
  { title: 'PrivateAclGroupListCollectionOutput' },
)

export const PrivateAclListCollectionOutputSchema = t.Object(
  {
    asns: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }), { title: 'Asns' })),
    cidrs: t.Optional(t.Array(t.Union([t.String(), t.String()]), { title: 'Cidrs' })),
    continents: t.Optional(
      t.Array(t.UnionEnum(['AF', 'AN', 'AS', 'EU', 'NA', 'OC', 'SA'], { default: undefined }), {
        title: 'Continents',
      }),
    ),
    countries: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        { title: 'Countries' },
      ),
    ),
    datacenters: t.Optional(t.Array(t.String(), { title: 'Datacenters' })),
    self: t.String({ title: 'Self' }),
    user_agents: t.Optional(t.Array(t.String(), { title: 'User Agents' })),
  },
  { title: 'PrivateAclListCollectionOutput' },
)

export const PublicAclGroupListOutputSchema = t.Object(
  {
    created_at: t.Integer({ maximum: 9007199254740991, title: 'Created At' }),
    description: t.String({ title: 'Description' }),
    list_type: t.UnionEnum(['UNKNOWN', 'ALLOW', 'DENY'], {
      title: 'List Type',
      default: undefined,
    }),
    name: t.String({ title: 'Name' }),
    origins: t.Optional(AclGroupOriginCollectionOutputSchema),
    resource_type: t.UnionEnum(
      ['UNKNOWN', 'CIDR', 'COUNTRY', 'CONTINENT', 'AS', 'DATACENTER', 'USERAGENT'],
      { title: 'Resource Type', default: undefined },
    ),
    self: t.String({ title: 'Self' }),
    status: t.Optional(
      t.UnionEnum(['INACTIVE', 'ACTIVE', 'EXPIRED'], { title: 'Status', default: undefined }),
    ),
    tags: t.Array(t.String({ pattern: '^[A-Z0-9]+(?:-[A-Z0-9]+)*$' }), { title: 'Tags' }),
    ttl: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Ttl' })),
    updated_at: t.Integer({ maximum: 9007199254740991, title: 'Updated At' }),
  },
  { title: 'PublicAclGroupListOutput' },
)

export const PublicAclGroupListCollectionOutputSchema = t.Object(
  {
    lists: t.Array(PublicAclGroupListOutputSchema, { title: 'Lists' }),
    self: t.String({ title: 'Self' }),
  },
  { title: 'PublicAclGroupListCollectionOutput' },
)

export const V1ModelsSourceSourceOutputSchema = t.Object(
  {
    dataset: t.String({ title: 'Dataset' }),
    description: t.String({ title: 'Description' }),
    maximum_risk: t.UnionEnum(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH'], {
      title: 'Maximum Risk',
      default: undefined,
    }),
    maximum_score: t.Integer({ maximum: 9007199254740991, title: 'Maximum Score' }),
    minimum_risk: t.UnionEnum(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH'], {
      title: 'Minimum Risk',
      default: undefined,
    }),
    minimum_score: t.Integer({ maximum: 9007199254740991, title: 'Minimum Score' }),
    name: t.String({ title: 'Name' }),
    refresh: t.UnionEnum(['1H', '6H', '12H', '1D', '7D', '30D', '90D', '180D', '365D'], {
      title: 'Refresh',
      default: undefined,
    }),
    self: t.String({ title: 'Self' }),
    source: t.String({ title: 'Source' }),
    time_ranges: t.Array(t.String(), { title: 'Time Ranges' }),
    updated_at: t.Integer({ maximum: 9007199254740991, title: 'Updated At' }),
    url: t.String({ title: 'Url' }),
  },
  { title: 'SourceOutput' },
)

export const SourceCollectionOutputSchema = t.Object(
  {
    self: t.String({ title: 'Self' }),
    sources: t.Array(V1ModelsSourceSourceOutputSchema, { title: 'Sources' }),
  },
  { title: 'SourceCollectionOutput' },
)

export const SourceTimeRangeOutputSchema = t.Object(
  {
    items: t.Integer({ maximum: 9007199254740991, title: 'Items' }),
    lapse: t.UnionEnum(['1H', '6H', '12H', '1D', '7D', '30D', '90D', '180D', '365D'], {
      title: 'Lapse',
      default: undefined,
    }),
    risk: t.UnionEnum(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH'], { title: 'Risk', default: undefined }),
    score: t.Integer({ maximum: 9007199254740991, title: 'Score' }),
    self: t.String({ title: 'Self' }),
    source: t.String({ title: 'Source' }),
    updated_at: t.Integer({ maximum: 9007199254740991, title: 'Updated At' }),
  },
  { title: 'SourceTimeRangeOutput' },
)

export const TokenOutputSchema = t.Object(
  {
    created_at: t.Integer({ maximum: 9007199254740991, title: 'Created At' }),
    last_minute_bucket_init_value: t.Integer({
      maximum: 9007199254740991,
      title: 'Last Minute Bucket Init Value',
    }),
    last_minute_bucket_refill_ratio: t.Integer({
      maximum: 9007199254740991,
      title: 'Last Minute Bucket Refill Ratio',
    }),
    last_minute_bucket_refresh: t.Integer({
      maximum: 9007199254740991,
      title: 'Last Minute Bucket Refresh',
    }),
    last_minute_bucket_value: t.Integer({
      maximum: 9007199254740991,
      title: 'Last Minute Bucket Value',
    }),
    last_month_bucket_init_value: t.Integer({
      maximum: 9007199254740991,
      title: 'Last Month Bucket Init Value',
    }),
    last_month_bucket_refresh: t.Integer({
      maximum: 9007199254740991,
      title: 'Last Month Bucket Refresh',
    }),
    last_month_bucket_value: t.Integer({
      maximum: 9007199254740991,
      title: 'Last Month Bucket Value',
    }),
    region_id: t.String({ title: 'Region Id' }),
    self: t.String({ title: 'Self' }),
    status: t.UnionEnum(['ENABLED', 'DISABLED'], { title: 'Status', default: undefined }),
    updated_at: t.Integer({ maximum: 9007199254740991, title: 'Updated At' }),
  },
  { title: 'TokenOutput' },
)

export const TypeOutputSchema = t.Object(
  {
    code: t.String({ title: 'Code' }),
    description: t.String({ title: 'Description' }),
    type: t.UnionEnum(['INTERACTIVE', 'CRAWLER', 'UNKNOWN'], { title: 'Type', default: undefined }),
  },
  { title: 'TypeOutput' },
)

export const UAOutputSchema = t.Object(
  {
    agent: t.String({ title: 'Agent' }),
    classification: t.UnionEnum(['CRAWLER', 'CLIENT', 'UNKNOWN'], {
      title: 'Classification',
      default: undefined,
    }),
    device: t.String({ title: 'Device' }),
    engine: t.String({ title: 'Engine' }),
    family: t.String({ title: 'Family' }),
    frequent: t.UnionEnum(['COMMON', 'RARE', 'VERY_RARE', 'UNKNOWN'], {
      title: 'Frequent',
      default: undefined,
    }),
    latest: t.String({ title: 'Latest' }),
    os: t.String({ title: 'Os' }),
    self: t.Optional(t.String({ title: 'Self' })),
    string: t.String({ title: 'String' }),
    type: t.String({ title: 'Type' }),
    vendor: t.String({ title: 'Vendor' }),
    version: t.String({ title: 'Version' }),
  },
  { title: 'UAOutput' },
)

export const UACollectionOutputSchema = t.Object(
  { results: t.Array(UAOutputSchema, { title: 'Results' }), self: t.String({ title: 'Self' }) },
  { title: 'UACollectionOutput' },
)

export const VendorOutputSchema = t.Object(
  { code: t.String({ title: 'Code' }), description: t.String({ title: 'Description' }) },
  { title: 'VendorOutput' },
)
