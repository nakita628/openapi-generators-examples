import { Type, type Static } from 'typebox'

export const AclGroupOriginOutputSchema = Type.Object(
  {
    created_at: Type.Integer(),
    origin: Type.String(),
    self: Type.String(),
    status: Type.Union([Type.Literal('INACTIVE'), Type.Literal('ACTIVE'), Type.Literal('EXPIRED')]),
    updated_at: Type.Integer(),
  },
  { ref: 'AclGroupOriginOutput' },
)

export type AclGroupOriginOutput = Static<typeof AclGroupOriginOutputSchema>

export const AclGroupOriginCollectionOutputSchema = Type.Object(
  { lists: Type.Array(AclGroupOriginOutputSchema), self: Type.String() },
  { ref: 'AclGroupOriginCollectionOutput' },
)

export type AclGroupOriginCollectionOutput = Static<typeof AclGroupOriginCollectionOutputSchema>

export const AclListCollectionOutputSchema = Type.Object(
  {
    asns: Type.Optional(Type.Array(Type.String(), { default: [] })),
    cidrs: Type.Optional(Type.Array(Type.String(), { default: [] })),
    continents: Type.Optional(Type.Array(Type.String(), { default: [] })),
    countries: Type.Optional(Type.Array(Type.String(), { default: [] })),
    datacenters: Type.Optional(Type.Array(Type.String(), { default: [] })),
    reported: Type.Optional(Type.Array(Type.String())),
    self: Type.String(),
  },
  { ref: 'AclListCollectionOutput' },
)

export type AclListCollectionOutput = Static<typeof AclListCollectionOutputSchema>

export const V1ModelsTokenSourceOutputSchema = Type.Object(
  {
    address: Type.String(),
    body: Type.String(),
    method: Type.String(),
    status_code: Type.Integer(),
    ua_string: Type.String(),
    uri: Type.String(),
  },
  { ref: 'v1__models__token__SourceOutput' },
)

export type V1ModelsTokenSourceOutput = Static<typeof V1ModelsTokenSourceOutputSchema>

export const ActivityOutputSchema = Type.Object(
  {
    created_at: Type.Integer(),
    data: Type.Object({}),
    description: Type.String(),
    event: Type.String(),
    self: Type.String(),
    source: V1ModelsTokenSourceOutputSchema,
  },
  { ref: 'ActivityOutput' },
)

export type ActivityOutput = Static<typeof ActivityOutputSchema>

export const ActivityCollectionOutputSchema = Type.Object(
  {
    activities: Type.Array(ActivityOutputSchema),
    page: Type.Integer(),
    page_size: Type.Integer(),
    self: Type.String(),
  },
  { ref: 'ActivityCollectionOutput' },
)

export type ActivityCollectionOutput = Static<typeof ActivityCollectionOutputSchema>

export const AutonomousSystemOutputSchema = Type.Object(
  {
    country_code: Type.Union([
      Type.Literal('AF'),
      Type.Literal('AP'),
      Type.Literal('AX'),
      Type.Literal('AL'),
      Type.Literal('DZ'),
      Type.Literal('AS'),
      Type.Literal('AD'),
      Type.Literal('AO'),
      Type.Literal('AI'),
      Type.Literal('AQ'),
      Type.Literal('AG'),
      Type.Literal('AR'),
      Type.Literal('AM'),
      Type.Literal('AW'),
      Type.Literal('AU'),
      Type.Literal('AT'),
      Type.Literal('AZ'),
      Type.Literal('BS'),
      Type.Literal('BH'),
      Type.Literal('BD'),
      Type.Literal('BB'),
      Type.Literal('BY'),
      Type.Literal('BE'),
      Type.Literal('BZ'),
      Type.Literal('BJ'),
      Type.Literal('BM'),
      Type.Literal('BT'),
      Type.Literal('BO'),
      Type.Literal('BQ'),
      Type.Literal('BA'),
      Type.Literal('BW'),
      Type.Literal('BV'),
      Type.Literal('BR'),
      Type.Literal('IO'),
      Type.Literal('BN'),
      Type.Literal('BG'),
      Type.Literal('BF'),
      Type.Literal('BI'),
      Type.Literal('CV'),
      Type.Literal('KH'),
      Type.Literal('CM'),
      Type.Literal('CA'),
      Type.Literal('KY'),
      Type.Literal('CF'),
      Type.Literal('TD'),
      Type.Literal('CL'),
      Type.Literal('CN'),
      Type.Literal('CX'),
      Type.Literal('CC'),
      Type.Literal('CO'),
      Type.Literal('KM'),
      Type.Literal('CG'),
      Type.Literal('CD'),
      Type.Literal('CK'),
      Type.Literal('CR'),
      Type.Literal('CI'),
      Type.Literal('HR'),
      Type.Literal('CU'),
      Type.Literal('CW'),
      Type.Literal('CY'),
      Type.Literal('CZ'),
      Type.Literal('DK'),
      Type.Literal('DJ'),
      Type.Literal('DM'),
      Type.Literal('DO'),
      Type.Literal('EC'),
      Type.Literal('EG'),
      Type.Literal('SV'),
      Type.Literal('GQ'),
      Type.Literal('ER'),
      Type.Literal('EE'),
      Type.Literal('ET'),
      Type.Literal('FK'),
      Type.Literal('FO'),
      Type.Literal('FJ'),
      Type.Literal('FI'),
      Type.Literal('FR'),
      Type.Literal('GF'),
      Type.Literal('PF'),
      Type.Literal('TF'),
      Type.Literal('GA'),
      Type.Literal('GM'),
      Type.Literal('GE'),
      Type.Literal('DE'),
      Type.Literal('GH'),
      Type.Literal('GI'),
      Type.Literal('GR'),
      Type.Literal('GL'),
      Type.Literal('GD'),
      Type.Literal('GP'),
      Type.Literal('GU'),
      Type.Literal('GT'),
      Type.Literal('GG'),
      Type.Literal('GN'),
      Type.Literal('GW'),
      Type.Literal('GY'),
      Type.Literal('HT'),
      Type.Literal('HM'),
      Type.Literal('VA'),
      Type.Literal('HN'),
      Type.Literal('HK'),
      Type.Literal('HU'),
      Type.Literal('IS'),
      Type.Literal('IN'),
      Type.Literal('ID'),
      Type.Literal('IR'),
      Type.Literal('IQ'),
      Type.Literal('IE'),
      Type.Literal('IM'),
      Type.Literal('IL'),
      Type.Literal('IT'),
      Type.Literal('JM'),
      Type.Literal('JP'),
      Type.Literal('JE'),
      Type.Literal('JO'),
      Type.Literal('KZ'),
      Type.Literal('KE'),
      Type.Literal('KI'),
      Type.Literal('KP'),
      Type.Literal('KR'),
      Type.Literal('KW'),
      Type.Literal('KG'),
      Type.Literal('LA'),
      Type.Literal('LV'),
      Type.Literal('LB'),
      Type.Literal('LS'),
      Type.Literal('LR'),
      Type.Literal('LY'),
      Type.Literal('LI'),
      Type.Literal('LT'),
      Type.Literal('LU'),
      Type.Literal('MO'),
      Type.Literal('MK'),
      Type.Literal('MG'),
      Type.Literal('MW'),
      Type.Literal('MY'),
      Type.Literal('MV'),
      Type.Literal('ML'),
      Type.Literal('MT'),
      Type.Literal('MH'),
      Type.Literal('MQ'),
      Type.Literal('MR'),
      Type.Literal('MU'),
      Type.Literal('YT'),
      Type.Literal('MX'),
      Type.Literal('FM'),
      Type.Literal('MD'),
      Type.Literal('MC'),
      Type.Literal('MN'),
      Type.Literal('ME'),
      Type.Literal('MS'),
      Type.Literal('MA'),
      Type.Literal('MZ'),
      Type.Literal('MM'),
      Type.Literal('NA'),
      Type.Literal('NR'),
      Type.Literal('NP'),
      Type.Literal('NL'),
      Type.Literal('NC'),
      Type.Literal('NZ'),
      Type.Literal('NI'),
      Type.Literal('NE'),
      Type.Literal('NG'),
      Type.Literal('NU'),
      Type.Literal('NF'),
      Type.Literal('MP'),
      Type.Literal('NO'),
      Type.Literal('OM'),
      Type.Literal('PK'),
      Type.Literal('PW'),
      Type.Literal('PS'),
      Type.Literal('PA'),
      Type.Literal('PG'),
      Type.Literal('PY'),
      Type.Literal('PE'),
      Type.Literal('PH'),
      Type.Literal('PN'),
      Type.Literal('PL'),
      Type.Literal('PT'),
      Type.Literal('PR'),
      Type.Literal('QA'),
      Type.Literal('RE'),
      Type.Literal('RO'),
      Type.Literal('RU'),
      Type.Literal('RW'),
      Type.Literal('BL'),
      Type.Literal('SH'),
      Type.Literal('KN'),
      Type.Literal('LC'),
      Type.Literal('MF'),
      Type.Literal('PM'),
      Type.Literal('VC'),
      Type.Literal('WS'),
      Type.Literal('SM'),
      Type.Literal('ST'),
      Type.Literal('SA'),
      Type.Literal('SN'),
      Type.Literal('RS'),
      Type.Literal('SC'),
      Type.Literal('SL'),
      Type.Literal('SG'),
      Type.Literal('SX'),
      Type.Literal('SK'),
      Type.Literal('SI'),
      Type.Literal('SB'),
      Type.Literal('SO'),
      Type.Literal('ZA'),
      Type.Literal('GS'),
      Type.Literal('SS'),
      Type.Literal('ES'),
      Type.Literal('LK'),
      Type.Literal('SD'),
      Type.Literal('SR'),
      Type.Literal('SJ'),
      Type.Literal('SZ'),
      Type.Literal('SE'),
      Type.Literal('CH'),
      Type.Literal('SY'),
      Type.Literal('TW'),
      Type.Literal('TJ'),
      Type.Literal('TZ'),
      Type.Literal('TH'),
      Type.Literal('TL'),
      Type.Literal('TG'),
      Type.Literal('TK'),
      Type.Literal('TO'),
      Type.Literal('TT'),
      Type.Literal('TN'),
      Type.Literal('TR'),
      Type.Literal('TM'),
      Type.Literal('TC'),
      Type.Literal('TV'),
      Type.Literal('UG'),
      Type.Literal('UA'),
      Type.Literal('AE'),
      Type.Literal('GB'),
      Type.Literal('US'),
      Type.Literal('UM'),
      Type.Literal('UY'),
      Type.Literal('UZ'),
      Type.Literal('VU'),
      Type.Literal('VE'),
      Type.Literal('VN'),
      Type.Literal('VG'),
      Type.Literal('VI'),
      Type.Literal('WF'),
      Type.Literal('EH'),
      Type.Literal('YE'),
      Type.Literal('ZM'),
      Type.Literal('ZW'),
      Type.Literal('ZZ'),
      Type.Literal('EU'),
      Type.Literal('RESERVED BY RFC6793'),
    ]),
    description: Type.Optional(Type.String()),
    name: Type.String(),
    prefixes: Type.String(),
    registry: Type.String(),
    registry_date: Type.Optional(Type.String({ pattern: '^(\\d{4})(\\d{2})(\\d{2})$' })),
    risk: Type.Optional(
      Type.Union([
        Type.Literal('UNKNOWN'),
        Type.Literal('LOW'),
        Type.Literal('MEDIUM'),
        Type.Literal('HIGH'),
      ]),
    ),
    score: Type.Optional(Type.Integer()),
    self: Type.Optional(Type.String()),
    status: Type.String(),
  },
  { ref: 'AutonomousSystemOutput' },
)

export type AutonomousSystemOutput = Static<typeof AutonomousSystemOutputSchema>

export const AutonomousSystemPrefixOutputSchema = Type.Object(
  {
    asn: Type.Optional(Type.String()),
    description: Type.String(),
    mantainer: Type.String(),
    object_type: Type.String(),
    registry_date: Type.Optional(Type.String({ pattern: '^(\\d{4})(\\d{2})(\\d{2})$' })),
    registry_status: Type.Optional(Type.String()),
    risk: Type.Optional(
      Type.Union([
        Type.Literal('UNKNOWN'),
        Type.Literal('LOW'),
        Type.Literal('MEDIUM'),
        Type.Literal('HIGH'),
      ]),
    ),
    score: Type.Optional(Type.Integer()),
    self: Type.Optional(Type.String()),
  },
  {
    ref: 'AutonomousSystemPrefixOutput',
    description: 'AutonomousSystemPrefixResponse class to return the information to the user',
  },
)

export type AutonomousSystemPrefixOutput = Static<typeof AutonomousSystemPrefixOutputSchema>

export const AutonomousSystemPrefixesOutputSchema = Type.Object(
  {
    asn: Type.Optional(Type.String()),
    prefixes_v4: Type.Array(AutonomousSystemPrefixOutputSchema),
    prefixes_v6: Type.Array(AutonomousSystemPrefixOutputSchema),
    self: Type.String(),
  },
  { ref: 'AutonomousSystemPrefixesOutput' },
)

export type AutonomousSystemPrefixesOutput = Static<typeof AutonomousSystemPrefixesOutputSchema>

export const AutonomousSystemRegistryOutputSchema = Type.Object(
  { code: Type.String(), name: Type.String(), self: Type.String() },
  { ref: 'AutonomousSystemRegistryOutput', description: 'The Registry information' },
)

export type AutonomousSystemRegistryOutput = Static<typeof AutonomousSystemRegistryOutputSchema>

export const AutonomousSystemStatusOutputSchema = Type.Object(
  { code: Type.String(), name: Type.String(), self: Type.String() },
  { ref: 'AutonomousSystemStatusOutput', description: 'The Status information' },
)

export type AutonomousSystemStatusOutput = Static<typeof AutonomousSystemStatusOutputSchema>

export const BodyAssessIpSetCsvV1AssessIpCsvPostSchema = Type.Object(
  { csv_file: Type.String({ description: 'The CSV file with the IP addresses' }) },
  { ref: 'Body_assess_ip_set_csv_v1_assess_ip_csv_post' },
)

export type BodyAssessIpSetCsvV1AssessIpCsvPost = Static<
  typeof BodyAssessIpSetCsvV1AssessIpCsvPostSchema
>

export const BodyAssessIpSetCsvV1GeoCsvPostSchema = Type.Object(
  { csv_file: Type.String({ description: 'The CSV file with the IP addresses' }) },
  { ref: 'Body_assess_ip_set_csv_v1_geo_csv_post' },
)

export type BodyAssessIpSetCsvV1GeoCsvPost = Static<typeof BodyAssessIpSetCsvV1GeoCsvPostSchema>

export const BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPutSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('ACTIVE'), Type.Literal('INACTIVE')], {
      description: 'The status of the list. ACTIVE or INACTIVE',
    }),
  },
  { ref: 'Body_change_status_of_the_allowlist_v1_allowlist_public__allowlist_id__put' },
)

export type BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPut = Static<
  typeof BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPutSchema
>

export const BodyChangeStatusOfTheDenylistV1DenylistPublicDenylistIdPutSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('ACTIVE'), Type.Literal('INACTIVE')], {
      description: 'The status of the list. ACTIVE or INACTIVE',
    }),
  },
  { ref: 'Body_change_status_of_the_denylist_v1_denylist_public__denylist_id__put' },
)

export type BodyChangeStatusOfTheDenylistV1DenylistPublicDenylistIdPut = Static<
  typeof BodyChangeStatusOfTheDenylistV1DenylistPublicDenylistIdPutSchema
>

export const BodyChangeStatusOfTheOriginAllowlistV1AllowlistPrivateAllowlistIdOriginPutSchema =
  Type.Object(
    {
      origin: Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2083,
        description: 'The protocol and domain of the origin to change the status',
      }),
      status: Type.Union(
        [Type.Literal('ACTIVE'), Type.Literal('INACTIVE'), Type.Literal('DELETED')],
        { description: 'The status of the list. ACTIVE, INACTIVE, DELETED' },
      ),
    },
    {
      ref: 'Body_change_status_of_the_origin_allowlist_v1_allowlist_private__allowlist_id__origin_put',
    },
  )

export type BodyChangeStatusOfTheOriginAllowlistV1AllowlistPrivateAllowlistIdOriginPut = Static<
  typeof BodyChangeStatusOfTheOriginAllowlistV1AllowlistPrivateAllowlistIdOriginPutSchema
>

export const BodyChangeStatusOfTheOriginAllowlistV1AllowlistPublicAllowlistIdOriginPutSchema =
  Type.Object(
    {
      origin: Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2083,
        description: 'The protocol and domain of the origin to change the status',
      }),
      status: Type.Union(
        [Type.Literal('ACTIVE'), Type.Literal('INACTIVE'), Type.Literal('DELETED')],
        { description: 'The status of the list. ACTIVE, INACTIVE, DELETED' },
      ),
    },
    {
      ref: 'Body_change_status_of_the_origin_allowlist_v1_allowlist_public__allowlist_id__origin_put',
    },
  )

export type BodyChangeStatusOfTheOriginAllowlistV1AllowlistPublicAllowlistIdOriginPut = Static<
  typeof BodyChangeStatusOfTheOriginAllowlistV1AllowlistPublicAllowlistIdOriginPutSchema
>

export const BodyChangeStatusOfTheOriginDenylistV1DenylistPrivateDenylistIdOriginPutSchema =
  Type.Object(
    {
      origin: Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2083,
        description: 'The protocol and domain of the origin to change the status',
      }),
      status: Type.Union(
        [Type.Literal('ACTIVE'), Type.Literal('INACTIVE'), Type.Literal('DELETED')],
        { description: 'The status of the list. ACTIVE, INACTIVE, DELETED' },
      ),
    },
    {
      ref: 'Body_change_status_of_the_origin_denylist_v1_denylist_private__denylist_id__origin_put',
    },
  )

export type BodyChangeStatusOfTheOriginDenylistV1DenylistPrivateDenylistIdOriginPut = Static<
  typeof BodyChangeStatusOfTheOriginDenylistV1DenylistPrivateDenylistIdOriginPutSchema
>

export const BodyChangeStatusOfTheOriginDenylistV1DenylistPublicDenylistIdOriginPutSchema =
  Type.Object(
    {
      origin: Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2083,
        description: 'The protocol and domain of the origin to change the status',
      }),
      status: Type.Union(
        [Type.Literal('ACTIVE'), Type.Literal('INACTIVE'), Type.Literal('DELETED')],
        { description: 'The status of the list. ACTIVE, INACTIVE, DELETED' },
      ),
    },
    {
      ref: 'Body_change_status_of_the_origin_denylist_v1_denylist_public__denylist_id__origin_put',
    },
  )

export type BodyChangeStatusOfTheOriginDenylistV1DenylistPublicDenylistIdOriginPut = Static<
  typeof BodyChangeStatusOfTheOriginDenylistV1DenylistPublicDenylistIdOriginPutSchema
>

export const PrivateAclGroupListInputSchema = Type.Object(
  {
    description: Type.String(),
    name: Type.String(),
    resource_type: Type.Union([
      Type.Literal('UNKNOWN'),
      Type.Literal('CIDR'),
      Type.Literal('COUNTRY'),
      Type.Literal('CONTINENT'),
      Type.Literal('AS'),
      Type.Literal('DATACENTER'),
      Type.Literal('USERAGENT'),
    ]),
    tags: Type.Array(Type.String({ pattern: '^[A-Z0-9]+(?:-[A-Z0-9]+)*$' })),
    ttl: Type.Optional(Type.Integer()),
  },
  { ref: 'PrivateAclGroupListInput' },
)

export type PrivateAclGroupListInput = Static<typeof PrivateAclGroupListInputSchema>

export const BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePostSchema = Type.Object(
  { payload: PrivateAclGroupListInputSchema },
  { ref: 'Body_create_private_allowlist_of_the_user_v1_allowlist_private_post' },
)

export type BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePost = Static<
  typeof BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePostSchema
>

export const BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePostSchema = Type.Object(
  { payload: PrivateAclGroupListInputSchema },
  { ref: 'Body_create_private_denylist_of_the_user_v1_denylist_private_post' },
)

export type BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePost = Static<
  typeof BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePostSchema
>

export const BodyDeleteTokenV1OriginTokenDeleteSchema = Type.Object(
  { origin_token_id: Type.String() },
  { ref: 'Body_delete_token_v1_origin_token_delete' },
)

export type BodyDeleteTokenV1OriginTokenDelete = Static<
  typeof BodyDeleteTokenV1OriginTokenDeleteSchema
>

export const BodyDisableOriginTokenV1OriginTokenDisablePutSchema = Type.Object(
  { origin_token_id: Type.String() },
  { ref: 'Body_disable_origin_token_v1_origin_token_disable_put' },
)

export type BodyDisableOriginTokenV1OriginTokenDisablePut = Static<
  typeof BodyDisableOriginTokenV1OriginTokenDisablePutSchema
>

export const BodyEnableOriginTokenV1OriginTokenEnablePutSchema = Type.Object(
  { origin_token_id: Type.String() },
  { ref: 'Body_enable_origin_token_v1_origin_token_enable_put' },
)

export type BodyEnableOriginTokenV1OriginTokenEnablePut = Static<
  typeof BodyEnableOriginTokenV1OriginTokenEnablePutSchema
>

export const BodyParseUserAgentsCsvV1UaCsvPostSchema = Type.Object(
  { csv_file: Type.String({ description: 'The CSV file with the User Agents to parse' }) },
  { ref: 'Body_parse_user_agents_csv_v1_ua_csv_post' },
)

export type BodyParseUserAgentsCsvV1UaCsvPost = Static<
  typeof BodyParseUserAgentsCsvV1UaCsvPostSchema
>

export const BodyQueryAsnPrefixInformationV1AsnPrefixPostSchema = Type.Object(
  { prefix: Type.String() },
  { ref: 'Body_query_asn_prefix_information_v1_asn_prefix_post' },
)

export type BodyQueryAsnPrefixInformationV1AsnPrefixPost = Static<
  typeof BodyQueryAsnPrefixInformationV1AsnPrefixPostSchema
>

export const BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPostSchema = Type.Object(
  { prefix: Type.String() },
  { ref: 'Body_query_datacenter_prefix_information_v1_datacenter_prefix_post' },
)

export type BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPost = Static<
  typeof BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPostSchema
>

export const BodyQueryOriginStatusV1OriginStatusPostSchema = Type.Object(
  {
    address: Type.Optional(
      Type.Union([Type.String({ format: 'ipv4' }), Type.String({ format: 'ipv6' })], {
        description: 'The IP address to query the status',
      }),
    ),
    cookie_id: Type.Optional(
      Type.String({ format: 'uuid', description: 'The cookie id to query the status' }),
    ),
  },
  { ref: 'Body_query_origin_status_v1_origin_status_post' },
)

export type BodyQueryOriginStatusV1OriginStatusPost = Static<
  typeof BodyQueryOriginStatusV1OriginStatusPostSchema
>

export const BodyQueryOriginTokenInfoV1OriginTokenPostSchema = Type.Object(
  { origin_token_id: Type.String() },
  { ref: 'Body_query_origin_token_info_v1_origin_token_post' },
)

export type BodyQueryOriginTokenInfoV1OriginTokenPost = Static<
  typeof BodyQueryOriginTokenInfoV1OriginTokenPostSchema
>

export const BodyUpdateConfigurationOriginV1OriginPutSchema = Type.Object(
  {
    config: Type.Optional(
      Type.Object({}, { description: 'The configuration information to store in the origin.' }),
    ),
    origin: Type.String({ description: 'The origin site to modify the configruation' }),
  },
  { ref: 'Body_update_configuration_origin_v1_origin_put' },
)

export type BodyUpdateConfigurationOriginV1OriginPut = Static<
  typeof BodyUpdateConfigurationOriginV1OriginPutSchema
>

export const BodyUpdatePrivateAllowlistOfTheUserV1AllowlistPrivateAllowlistIdPutSchema =
  Type.Object(
    {
      description: Type.Optional(
        Type.String({ description: 'The human readable full description of the list' }),
      ),
      name: Type.Optional(Type.String({ description: 'The name of the list' })),
      tags: Type.Optional(
        Type.Array(Type.String({ pattern: '^[A-Z0-9]+(?:-[A-Z0-9]+)*$' }), {
          description: 'The list of tags to associate with the list',
        }),
      ),
      ttl: Type.Optional(
        Type.Integer({
          description: 'Optional. The Time To Live (TTL) of a resource in the list in seconds.',
        }),
      ),
    },
    { ref: 'Body_update_private_allowlist_of_the_user_v1_allowlist_private__allowlist_id__put' },
  )

export type BodyUpdatePrivateAllowlistOfTheUserV1AllowlistPrivateAllowlistIdPut = Static<
  typeof BodyUpdatePrivateAllowlistOfTheUserV1AllowlistPrivateAllowlistIdPutSchema
>

export const BodyUpdatePrivateContentOfTheAllowlistOfTheUserV1AllowlistPrivateAllowlistIdContentPutSchema =
  Type.Object(
    {
      append: Type.Optional(
        Type.Array(Type.String(), {
          description: 'The name of the resources to append to the allowlist',
        }),
      ),
      remove: Type.Optional(
        Type.Array(Type.String(), {
          description: 'The name of the resources to remove from the allowlist',
        }),
      ),
    },
    {
      ref: 'Body_update_private_content_of_the_allowlist_of_the_user_v1_allowlist_private__allowlist_id__content_put',
    },
  )

export type BodyUpdatePrivateContentOfTheAllowlistOfTheUserV1AllowlistPrivateAllowlistIdContentPut =
  Static<
    typeof BodyUpdatePrivateContentOfTheAllowlistOfTheUserV1AllowlistPrivateAllowlistIdContentPutSchema
  >

export const BodyUpdatePrivateContentOfTheDenylistOfTheUserV1DenylistPrivateDenylistIdContentPutSchema =
  Type.Object(
    {
      append: Type.Optional(
        Type.Array(Type.String(), {
          description: 'The name of the resources to append to the denylist',
        }),
      ),
      remove: Type.Optional(
        Type.Array(Type.String(), {
          description: 'The name of the resources to remove from the denylist',
        }),
      ),
    },
    {
      ref: 'Body_update_private_content_of_the_denylist_of_the_user_v1_denylist_private__denylist_id__content_put',
    },
  )

export type BodyUpdatePrivateContentOfTheDenylistOfTheUserV1DenylistPrivateDenylistIdContentPut =
  Static<
    typeof BodyUpdatePrivateContentOfTheDenylistOfTheUserV1DenylistPrivateDenylistIdContentPutSchema
  >

export const BodyUpdatePrivateDenylistOfTheUserV1DenylistPrivateDenylistIdPutSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'The human readable full description of the list' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the list' })),
    tags: Type.Optional(
      Type.Array(Type.String({ pattern: '^[A-Z0-9]+(?:-[A-Z0-9]+)*$' }), {
        description: 'The list of tags to associate with the list',
      }),
    ),
    ttl: Type.Optional(
      Type.Integer({
        description: 'Optional. The Time To Live (TTL) of a resource in the list in seconds.',
      }),
    ),
  },
  { ref: 'Body_update_private_denylist_of_the_user_v1_denylist_private__denylist_id__put' },
)

export type BodyUpdatePrivateDenylistOfTheUserV1DenylistPrivateDenylistIdPut = Static<
  typeof BodyUpdatePrivateDenylistOfTheUserV1DenylistPrivateDenylistIdPutSchema
>

export const DatacenterOutputSchema = Type.Object(
  {
    asn: Type.String(),
    description: Type.Optional(Type.String()),
    name: Type.String(),
    prefixes: Type.String(),
    risk: Type.Optional(
      Type.Union([
        Type.Literal('UNKNOWN'),
        Type.Literal('LOW'),
        Type.Literal('MEDIUM'),
        Type.Literal('HIGH'),
      ]),
    ),
    score: Type.Optional(Type.Integer()),
    self: Type.String(),
    source: Type.String(),
    status: Type.Optional(
      Type.Union([Type.Literal('disabled'), Type.Literal('enabled')], { default: 'enabled' }),
    ),
  },
  { ref: 'DatacenterOutput' },
)

export type DatacenterOutput = Static<typeof DatacenterOutputSchema>

export const DatacenterPrefixOutputSchema = Type.Object(
  {
    datacenter: Type.String(),
    ip_abuse_total: Type.Optional(Type.Integer({ default: 0 })),
    max_score: Type.Optional(Type.Integer({ default: 0 })),
    min_score: Type.Optional(Type.Integer({ default: 0 })),
    risk: Type.Optional(
      Type.Union([
        Type.Literal('UNKNOWN'),
        Type.Literal('LOW'),
        Type.Literal('MEDIUM'),
        Type.Literal('HIGH'),
      ]),
    ),
    score: Type.Optional(Type.Integer()),
    self: Type.Optional(Type.String()),
  },
  { ref: 'DatacenterPrefixOutput' },
)

export type DatacenterPrefixOutput = Static<typeof DatacenterPrefixOutputSchema>

export const DatacenterPrefixesOutputSchema = Type.Object(
  {
    prefixes_v4: Type.Array(DatacenterPrefixOutputSchema),
    prefixes_v6: Type.Array(DatacenterPrefixOutputSchema),
    self: Type.String(),
  },
  { ref: 'DatacenterPrefixesOutput' },
)

export type DatacenterPrefixesOutput = Static<typeof DatacenterPrefixesOutputSchema>

export const DatasetTypeOutputSchema = Type.Object(
  {
    description: Type.String(),
    items: Type.Integer(),
    name: Type.String(),
    self: Type.String(),
    status: Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')]),
    type: Type.Union([Type.Literal('ip'), Type.Literal('domain')]),
  },
  { ref: 'DatasetTypeOutput', description: 'The Status information' },
)

export type DatasetTypeOutput = Static<typeof DatasetTypeOutputSchema>

export const DatasetTypeCollectionOutputSchema = Type.Object(
  { self: Type.String(), types: Type.Array(DatasetTypeOutputSchema) },
  { ref: 'DatasetTypeCollectionOutput' },
)

export type DatasetTypeCollectionOutput = Static<typeof DatasetTypeCollectionOutputSchema>

export const DeviceOutputSchema = Type.Object(
  { code: Type.String(), description: Type.String() },
  { ref: 'DeviceOutput' },
)

export type DeviceOutput = Static<typeof DeviceOutputSchema>

export const FamilyOutputSchema = Type.Object(
  { code: Type.String(), description: Type.String() },
  { ref: 'FamilyOutput' },
)

export type FamilyOutput = Static<typeof FamilyOutputSchema>

export const GeoIPOutputSchema = Type.Object(
  {
    accuracy_radius: Type.Number(),
    asn_country_iso_code: Type.String(),
    city_geoname_code: Type.Integer(),
    city_name: Type.String(),
    continent_code: Type.String(),
    country_iso_code: Type.String(),
    hostnames: Type.Array(Type.String()),
    latitude: Type.Number(),
    longitude: Type.Number(),
    postal_code: Type.String(),
    region_geoname_code: Type.Integer(),
    region_name: Type.String(),
    self: Type.Optional(Type.String()),
    time_zone: Type.String(),
  },
  { ref: 'GeoIPOutput' },
)

export type GeoIPOutput = Static<typeof GeoIPOutputSchema>

export const GeoIPCollectionOutputSchema = Type.Object(
  { results: Type.Array(GeoIPOutputSchema), self: Type.String() },
  { ref: 'GeoIPCollectionOutput' },
)

export type GeoIPCollectionOutput = Static<typeof GeoIPCollectionOutputSchema>

export const ValidationErrorSchema = Type.Object(
  {
    loc: Type.Array(Type.Union([Type.String(), Type.Integer()])),
    msg: Type.String(),
    type: Type.String(),
  },
  { ref: 'ValidationError' },
)

export type ValidationError = Static<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Type.Object(
  { detail: Type.Optional(Type.Array(ValidationErrorSchema)) },
  { ref: 'HTTPValidationError' },
)

export type HTTPValidationError = Static<typeof HTTPValidationErrorSchema>

export const IPAssessmentOutputSchema = Type.Object(
  {
    allowlisted: Type.String(),
    asn: Type.String(),
    asn_prefix: Type.String(),
    datacenter: Type.String(),
    datacenter_prefix: Type.String(),
    datasets: Type.Array(Type.String()),
    denylisted: Type.String(),
    first_appearance: Type.Array(Type.String()),
    last_appearance: Type.Array(Type.String()),
    reason: Type.String(),
    risk: Type.Union([
      Type.Literal('UNKNOWN'),
      Type.Literal('LOW'),
      Type.Literal('MEDIUM'),
      Type.Literal('HIGH'),
    ]),
    score: Type.Optional(Type.Integer()),
    self: Type.Optional(Type.String()),
    sources: Type.Array(Type.String()),
  },
  { ref: 'IPAssessmentOutput' },
)

export type IPAssessmentOutput = Static<typeof IPAssessmentOutputSchema>

export const IPAssessmentCollectionOutputSchema = Type.Object(
  { results: Type.Array(IPAssessmentOutputSchema), self: Type.String() },
  { ref: 'IPAssessmentCollectionOutput' },
)

export type IPAssessmentCollectionOutput = Static<typeof IPAssessmentCollectionOutputSchema>

export const IPListOutputSchema = Type.Object(
  {
    dataset: Type.String(),
    expiry: Type.Integer(),
    last_report: Type.Integer(),
    protocol: Type.Union([Type.Literal('ALL'), Type.Literal('IPV4'), Type.Literal('IPV6')]),
    self: Type.String(),
    tags: Type.Optional(Type.Array(Type.String({ pattern: '^[A-Z0-9]+(?:-[A-Z0-9]+)*$' }))),
    total_reports: Type.Integer(),
  },
  { ref: 'IPListOutput' },
)

export type IPListOutput = Static<typeof IPListOutputSchema>

export const IPListCollectionOutputSchema = Type.Object(
  { addresses: Type.Array(IPListOutputSchema), self: Type.String() },
  { ref: 'IPListCollectionOutput' },
)

export type IPListCollectionOutput = Static<typeof IPListCollectionOutputSchema>

export const IPLogOutputSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('ADD'), Type.Literal('DELETE')]),
    cidr: Type.Optional(Type.String()),
    dataset: Type.String(),
    lapse: Type.Union([
      Type.Literal('1H'),
      Type.Literal('6H'),
      Type.Literal('12H'),
      Type.Literal('1D'),
      Type.Literal('7D'),
      Type.Literal('30D'),
      Type.Literal('90D'),
      Type.Literal('180D'),
      Type.Literal('365D'),
    ]),
    risk: Type.Union([
      Type.Literal('UNKNOWN'),
      Type.Literal('LOW'),
      Type.Literal('MEDIUM'),
      Type.Literal('HIGH'),
    ]),
    score: Type.Optional(Type.Integer()),
    self: Type.Optional(Type.String()),
    source: Type.String(),
    timestamp: Type.Integer(),
    debug: Type.Unknown(),
  },
  { ref: 'IPLogOutput' },
)

export type IPLogOutput = Static<typeof IPLogOutputSchema>

export const IPLogCollectionOutputSchema = Type.Object(
  {
    logs: Type.Array(IPLogOutputSchema),
    self: Type.Optional(Type.String()),
    debug: Type.Unknown(),
  },
  { ref: 'IPLogCollectionOutput' },
)

export type IPLogCollectionOutput = Static<typeof IPLogCollectionOutputSchema>

export const OSOutputSchema = Type.Object(
  { code: Type.String(), description: Type.String(), family: Type.String(), vendor: Type.String() },
  { ref: 'OSOutput' },
)

export type OSOutput = Static<typeof OSOutputSchema>

export const OriginAddressStatusOutputSchema = Type.Object(
  {
    address: Type.String(),
    created_at: Type.Optional(Type.Integer()),
    expiry: Type.Optional(Type.Integer()),
    log_id: Type.Optional(Type.String()),
    status: Type.String(),
    updated_at: Type.Optional(Type.Integer()),
  },
  { ref: 'OriginAddressStatusOutput' },
)

export type OriginAddressStatusOutput = Static<typeof OriginAddressStatusOutputSchema>

export const OriginAddressStatusCollectionOutputSchema = Type.Object(
  {
    addresses: Type.Array(OriginAddressStatusOutputSchema),
    page: Type.Integer(),
    page_size: Type.Integer(),
    self: Type.String(),
  },
  { ref: 'OriginAddressStatusCollectionOutput' },
)

export type OriginAddressStatusCollectionOutput = Static<
  typeof OriginAddressStatusCollectionOutputSchema
>

export const OriginClientAnalysisOutputSchema = Type.Object(
  {
    client_browser: Type.Integer(),
    client_crawler: Type.Integer(),
    client_email: Type.Integer(),
    client_library: Type.Integer(),
    client_mobile_browser: Type.Integer(),
    client_multimedia_player: Type.Integer(),
    client_offline_browser: Type.Integer(),
    client_total: Type.Integer(),
    client_ua_anonymizer: Type.Integer(),
    client_unrecognized: Type.Integer(),
    client_validator: Type.Integer(),
    client_wap_browser: Type.Integer(),
    crawler_feed_fetcher: Type.Integer(),
    crawler_link_checker: Type.Integer(),
    crawler_marketing: Type.Integer(),
    crawler_screenshot_creator: Type.Integer(),
    crawler_search_engine_bot: Type.Integer(),
    crawler_site_monitor: Type.Integer(),
    crawler_speed_tester: Type.Integer(),
    crawler_tool: Type.Integer(),
    crawler_total: Type.Integer(),
    crawler_uncategorised: Type.Integer(),
    crawler_unrecognized: Type.Integer(),
    crawler_virus_scanner: Type.Integer(),
    crawler_vulnerability_scanner: Type.Integer(),
    crawler_web_scraper: Type.Integer(),
    timestamp: Type.Integer(),
    total: Type.Integer(),
  },
  { ref: 'OriginClientAnalysisOutput' },
)

export type OriginClientAnalysisOutput = Static<typeof OriginClientAnalysisOutputSchema>

export const OriginClientAnalysisCollectionOutputSchema = Type.Object(
  {
    data: Type.Array(OriginClientAnalysisOutputSchema),
    from_timestamp: Type.Integer(),
    interval: Type.String(),
    self: Type.String(),
    to_timestamp: Type.Integer(),
  },
  { ref: 'OriginClientAnalysisCollectionOutput' },
)

export type OriginClientAnalysisCollectionOutput = Static<
  typeof OriginClientAnalysisCollectionOutputSchema
>

export const OriginOutputSchema = Type.Object(
  {
    actions: Type.String(),
    addresses: Type.String(),
    config: Type.Object({}),
    cookies: Type.String(),
    created_at: Type.Integer(),
    logs: Type.String(),
    origin: Type.String(),
    scripts: Type.String(),
    self: Type.String(),
    status: Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')]),
    token: Type.String(),
    updated_at: Type.Integer(),
  },
  { ref: 'OriginOutput' },
)

export type OriginOutput = Static<typeof OriginOutputSchema>

export const OriginCollectionOutputSchema = Type.Object(
  { origins: Type.Array(OriginOutputSchema), self: Type.String() },
  { ref: 'OriginCollectionOutput' },
)

export type OriginCollectionOutput = Static<typeof OriginCollectionOutputSchema>

export const OriginCookieIdStatusOutputSchema = Type.Object(
  {
    cookie_id: Type.String(),
    created_at: Type.Optional(Type.Integer()),
    expiry: Type.Optional(Type.Integer()),
    log_id: Type.Optional(Type.String()),
    status: Type.String(),
    updated_at: Type.Optional(Type.Integer()),
  },
  { ref: 'OriginCookieIdStatusOutput' },
)

export type OriginCookieIdStatusOutput = Static<typeof OriginCookieIdStatusOutputSchema>

export const OriginCookieIdStatusCollectionOutputSchema = Type.Object(
  {
    cookie_ids: Type.Array(OriginCookieIdStatusOutputSchema),
    page: Type.Integer(),
    page_size: Type.Integer(),
    self: Type.String(),
  },
  { ref: 'OriginCookieIdStatusCollectionOutput' },
)

export type OriginCookieIdStatusCollectionOutput = Static<
  typeof OriginCookieIdStatusCollectionOutputSchema
>

export const OriginScriptsOutputSchema = Type.Object(
  { detection: Type.String(), self: Type.String() },
  { ref: 'OriginScriptsOutput' },
)

export type OriginScriptsOutput = Static<typeof OriginScriptsOutputSchema>

export const OriginStatusDetailsOutputSchema = Type.Object(
  {
    cardinality: Type.Integer(),
    description: Type.String(),
    self: Type.String(),
    status: Type.String(),
  },
  { ref: 'OriginStatusDetailsOutput' },
)

export type OriginStatusDetailsOutput = Static<typeof OriginStatusDetailsOutputSchema>

export const OriginStatusDetailsCollectionOutputSchema = Type.Object(
  { list: Type.Array(OriginStatusDetailsOutputSchema), self: Type.String() },
  { ref: 'OriginStatusDetailsCollectionOutput' },
)

export type OriginStatusDetailsCollectionOutput = Static<
  typeof OriginStatusDetailsCollectionOutputSchema
>

export const OriginStatusOutputSchema = Type.Object(
  {
    address: Type.Optional(OriginAddressStatusOutputSchema),
    cookie_id: Type.Optional(OriginCookieIdStatusOutputSchema),
    self: Type.String(),
  },
  { ref: 'OriginStatusOutput' },
)

export type OriginStatusOutput = Static<typeof OriginStatusOutputSchema>

export const OriginTokenOutputSchema = Type.Object(
  {
    created_at: Type.Integer(),
    origin: Type.String(),
    region_id: Type.String(),
    self: Type.String(),
    status: Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')]),
    updated_at: Type.Integer(),
  },
  { ref: 'OriginTokenOutput' },
)

export type OriginTokenOutput = Static<typeof OriginTokenOutputSchema>

export const OriginTokenCollectionOutputSchema = Type.Object(
  { self: Type.String(), tokens: Type.Array(OriginTokenOutputSchema) },
  { ref: 'OriginTokenCollectionOutput' },
)

export type OriginTokenCollectionOutput = Static<typeof OriginTokenCollectionOutputSchema>

export const OriginTokenInputSchema = Type.Object(
  { origin: Type.String() },
  { ref: 'OriginTokenInput' },
)

export type OriginTokenInput = Static<typeof OriginTokenInputSchema>

export const OriginTrafficAnalysisOutputSchema = Type.Object(
  {
    asn_risky: Type.Integer(),
    bots: Type.Integer(),
    datacenters: Type.Integer(),
    denylists: Type.Integer(),
    network_country_mismatches: Type.Integer(),
    score_high: Type.Integer(),
    timestamp: Type.Integer(),
    total: Type.Integer(),
    webdrivers: Type.Integer(),
  },
  { ref: 'OriginTrafficAnalysisOutput' },
)

export type OriginTrafficAnalysisOutput = Static<typeof OriginTrafficAnalysisOutputSchema>

export const OriginTrafficAnalysisCollectionOutputSchema = Type.Object(
  {
    data: Type.Array(OriginTrafficAnalysisOutputSchema),
    from_timestamp: Type.Integer(),
    interval: Type.String(),
    self: Type.String(),
    to_timestamp: Type.Integer(),
  },
  { ref: 'OriginTrafficAnalysisCollectionOutput' },
)

export type OriginTrafficAnalysisCollectionOutput = Static<
  typeof OriginTrafficAnalysisCollectionOutputSchema
>

export const PrivateAclGroupListOutputSchema = Type.Object(
  {
    content: Type.String(),
    created_at: Type.Integer(),
    description: Type.String(),
    list_type: Type.Union([Type.Literal('UNKNOWN'), Type.Literal('ALLOW'), Type.Literal('DENY')]),
    name: Type.String(),
    origins: Type.Optional(AclGroupOriginCollectionOutputSchema),
    resource_type: Type.Union([
      Type.Literal('UNKNOWN'),
      Type.Literal('CIDR'),
      Type.Literal('COUNTRY'),
      Type.Literal('CONTINENT'),
      Type.Literal('AS'),
      Type.Literal('DATACENTER'),
      Type.Literal('USERAGENT'),
    ]),
    self: Type.String(),
    tags: Type.Array(Type.String({ pattern: '^[A-Z0-9]+(?:-[A-Z0-9]+)*$' })),
    ttl: Type.Optional(Type.Integer()),
    updated_at: Type.Integer(),
  },
  { ref: 'PrivateAclGroupListOutput' },
)

export type PrivateAclGroupListOutput = Static<typeof PrivateAclGroupListOutputSchema>

export const PrivateAclGroupListCollectionOutputSchema = Type.Object(
  { lists: Type.Array(PrivateAclGroupListOutputSchema), self: Type.String() },
  { ref: 'PrivateAclGroupListCollectionOutput' },
)

export type PrivateAclGroupListCollectionOutput = Static<
  typeof PrivateAclGroupListCollectionOutputSchema
>

export const PrivateAclListCollectionOutputSchema = Type.Object(
  {
    asns: Type.Optional(Type.Array(Type.Integer())),
    cidrs: Type.Optional(Type.Array(Type.Union([Type.String(), Type.String()]))),
    continents: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('AF'),
          Type.Literal('AN'),
          Type.Literal('AS'),
          Type.Literal('EU'),
          Type.Literal('NA'),
          Type.Literal('OC'),
          Type.Literal('SA'),
        ]),
      ),
    ),
    countries: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('AW'),
          Type.Literal('AF'),
          Type.Literal('AO'),
          Type.Literal('AI'),
          Type.Literal('AX'),
          Type.Literal('AL'),
          Type.Literal('AD'),
          Type.Literal('AE'),
          Type.Literal('AR'),
          Type.Literal('AM'),
          Type.Literal('AS'),
          Type.Literal('AQ'),
          Type.Literal('TF'),
          Type.Literal('AG'),
          Type.Literal('AU'),
          Type.Literal('AT'),
          Type.Literal('AZ'),
          Type.Literal('BI'),
          Type.Literal('BE'),
          Type.Literal('BJ'),
          Type.Literal('BQ'),
          Type.Literal('BF'),
          Type.Literal('BD'),
          Type.Literal('BG'),
          Type.Literal('BH'),
          Type.Literal('BS'),
          Type.Literal('BA'),
          Type.Literal('BL'),
          Type.Literal('BY'),
          Type.Literal('BZ'),
          Type.Literal('BM'),
          Type.Literal('BO'),
          Type.Literal('BR'),
          Type.Literal('BB'),
          Type.Literal('BN'),
          Type.Literal('BT'),
          Type.Literal('BV'),
          Type.Literal('BW'),
          Type.Literal('CF'),
          Type.Literal('CA'),
          Type.Literal('CC'),
          Type.Literal('CH'),
          Type.Literal('CL'),
          Type.Literal('CN'),
          Type.Literal('CI'),
          Type.Literal('CM'),
          Type.Literal('CD'),
          Type.Literal('CG'),
          Type.Literal('CK'),
          Type.Literal('CO'),
          Type.Literal('KM'),
          Type.Literal('CV'),
          Type.Literal('CR'),
          Type.Literal('CU'),
          Type.Literal('CW'),
          Type.Literal('CX'),
          Type.Literal('KY'),
          Type.Literal('CY'),
          Type.Literal('CZ'),
          Type.Literal('DE'),
          Type.Literal('DJ'),
          Type.Literal('DM'),
          Type.Literal('DK'),
          Type.Literal('DO'),
          Type.Literal('DZ'),
          Type.Literal('EC'),
          Type.Literal('EG'),
          Type.Literal('ER'),
          Type.Literal('EH'),
          Type.Literal('ES'),
          Type.Literal('EE'),
          Type.Literal('ET'),
          Type.Literal('FI'),
          Type.Literal('FJ'),
          Type.Literal('FK'),
          Type.Literal('FR'),
          Type.Literal('FO'),
          Type.Literal('FM'),
          Type.Literal('GA'),
          Type.Literal('GB'),
          Type.Literal('GE'),
          Type.Literal('GG'),
          Type.Literal('GH'),
          Type.Literal('GI'),
          Type.Literal('GN'),
          Type.Literal('GP'),
          Type.Literal('GM'),
          Type.Literal('GW'),
          Type.Literal('GQ'),
          Type.Literal('GR'),
          Type.Literal('GD'),
          Type.Literal('GL'),
          Type.Literal('GT'),
          Type.Literal('GF'),
          Type.Literal('GU'),
          Type.Literal('GY'),
          Type.Literal('HK'),
          Type.Literal('HM'),
          Type.Literal('HN'),
          Type.Literal('HR'),
          Type.Literal('HT'),
          Type.Literal('HU'),
          Type.Literal('ID'),
          Type.Literal('IM'),
          Type.Literal('IN'),
          Type.Literal('IO'),
          Type.Literal('IE'),
          Type.Literal('IR'),
          Type.Literal('IQ'),
          Type.Literal('IS'),
          Type.Literal('IL'),
          Type.Literal('IT'),
          Type.Literal('JM'),
          Type.Literal('JE'),
          Type.Literal('JO'),
          Type.Literal('JP'),
          Type.Literal('KZ'),
          Type.Literal('KE'),
          Type.Literal('KG'),
          Type.Literal('KH'),
          Type.Literal('KI'),
          Type.Literal('KN'),
          Type.Literal('KR'),
          Type.Literal('KW'),
          Type.Literal('LA'),
          Type.Literal('LB'),
          Type.Literal('LR'),
          Type.Literal('LY'),
          Type.Literal('LC'),
          Type.Literal('LI'),
          Type.Literal('LK'),
          Type.Literal('LS'),
          Type.Literal('LT'),
          Type.Literal('LU'),
          Type.Literal('LV'),
          Type.Literal('MO'),
          Type.Literal('MF'),
          Type.Literal('MA'),
          Type.Literal('MC'),
          Type.Literal('MD'),
          Type.Literal('MG'),
          Type.Literal('MV'),
          Type.Literal('MX'),
          Type.Literal('MH'),
          Type.Literal('MK'),
          Type.Literal('ML'),
          Type.Literal('MT'),
          Type.Literal('MM'),
          Type.Literal('ME'),
          Type.Literal('MN'),
          Type.Literal('MP'),
          Type.Literal('MZ'),
          Type.Literal('MR'),
          Type.Literal('MS'),
          Type.Literal('MQ'),
          Type.Literal('MU'),
          Type.Literal('MW'),
          Type.Literal('MY'),
          Type.Literal('YT'),
          Type.Literal('NA'),
          Type.Literal('NC'),
          Type.Literal('NE'),
          Type.Literal('NF'),
          Type.Literal('NG'),
          Type.Literal('NI'),
          Type.Literal('NU'),
          Type.Literal('NL'),
          Type.Literal('NO'),
          Type.Literal('NP'),
          Type.Literal('NR'),
          Type.Literal('NZ'),
          Type.Literal('OM'),
          Type.Literal('PK'),
          Type.Literal('PA'),
          Type.Literal('PN'),
          Type.Literal('PE'),
          Type.Literal('PH'),
          Type.Literal('PW'),
          Type.Literal('PG'),
          Type.Literal('PL'),
          Type.Literal('PR'),
          Type.Literal('KP'),
          Type.Literal('PT'),
          Type.Literal('PY'),
          Type.Literal('PS'),
          Type.Literal('PF'),
          Type.Literal('QA'),
          Type.Literal('RE'),
          Type.Literal('RO'),
          Type.Literal('RU'),
          Type.Literal('RW'),
          Type.Literal('SA'),
          Type.Literal('SD'),
          Type.Literal('SN'),
          Type.Literal('SG'),
          Type.Literal('GS'),
          Type.Literal('SH'),
          Type.Literal('SJ'),
          Type.Literal('SB'),
          Type.Literal('SL'),
          Type.Literal('SV'),
          Type.Literal('SM'),
          Type.Literal('SO'),
          Type.Literal('PM'),
          Type.Literal('RS'),
          Type.Literal('SS'),
          Type.Literal('ST'),
          Type.Literal('SR'),
          Type.Literal('SK'),
          Type.Literal('SI'),
          Type.Literal('SE'),
          Type.Literal('SZ'),
          Type.Literal('SX'),
          Type.Literal('SC'),
          Type.Literal('SY'),
          Type.Literal('TC'),
          Type.Literal('TD'),
          Type.Literal('TG'),
          Type.Literal('TH'),
          Type.Literal('TJ'),
          Type.Literal('TK'),
          Type.Literal('TM'),
          Type.Literal('TL'),
          Type.Literal('TO'),
          Type.Literal('TT'),
          Type.Literal('TN'),
          Type.Literal('TR'),
          Type.Literal('TV'),
          Type.Literal('TW'),
          Type.Literal('TZ'),
          Type.Literal('UG'),
          Type.Literal('UA'),
          Type.Literal('UM'),
          Type.Literal('UY'),
          Type.Literal('US'),
          Type.Literal('UZ'),
          Type.Literal('VA'),
          Type.Literal('VC'),
          Type.Literal('VE'),
          Type.Literal('VG'),
          Type.Literal('VI'),
          Type.Literal('VN'),
          Type.Literal('VU'),
          Type.Literal('WF'),
          Type.Literal('WS'),
          Type.Literal('YE'),
          Type.Literal('ZA'),
          Type.Literal('ZM'),
          Type.Literal('ZW'),
        ]),
      ),
    ),
    datacenters: Type.Optional(Type.Array(Type.String())),
    self: Type.String(),
    user_agents: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'PrivateAclListCollectionOutput' },
)

export type PrivateAclListCollectionOutput = Static<typeof PrivateAclListCollectionOutputSchema>

export const PublicAclGroupListOutputSchema = Type.Object(
  {
    created_at: Type.Integer(),
    description: Type.String(),
    list_type: Type.Union([Type.Literal('UNKNOWN'), Type.Literal('ALLOW'), Type.Literal('DENY')]),
    name: Type.String(),
    origins: Type.Optional(AclGroupOriginCollectionOutputSchema),
    resource_type: Type.Union([
      Type.Literal('UNKNOWN'),
      Type.Literal('CIDR'),
      Type.Literal('COUNTRY'),
      Type.Literal('CONTINENT'),
      Type.Literal('AS'),
      Type.Literal('DATACENTER'),
      Type.Literal('USERAGENT'),
    ]),
    self: Type.String(),
    status: Type.Optional(
      Type.Union([Type.Literal('INACTIVE'), Type.Literal('ACTIVE'), Type.Literal('EXPIRED')]),
    ),
    tags: Type.Array(Type.String({ pattern: '^[A-Z0-9]+(?:-[A-Z0-9]+)*$' })),
    ttl: Type.Optional(Type.Integer()),
    updated_at: Type.Integer(),
  },
  { ref: 'PublicAclGroupListOutput' },
)

export type PublicAclGroupListOutput = Static<typeof PublicAclGroupListOutputSchema>

export const PublicAclGroupListCollectionOutputSchema = Type.Object(
  { lists: Type.Array(PublicAclGroupListOutputSchema), self: Type.String() },
  { ref: 'PublicAclGroupListCollectionOutput' },
)

export type PublicAclGroupListCollectionOutput = Static<
  typeof PublicAclGroupListCollectionOutputSchema
>

export const V1ModelsSourceSourceOutputSchema = Type.Object(
  {
    dataset: Type.String(),
    description: Type.String(),
    maximum_risk: Type.Union([
      Type.Literal('UNKNOWN'),
      Type.Literal('LOW'),
      Type.Literal('MEDIUM'),
      Type.Literal('HIGH'),
    ]),
    maximum_score: Type.Integer(),
    minimum_risk: Type.Union([
      Type.Literal('UNKNOWN'),
      Type.Literal('LOW'),
      Type.Literal('MEDIUM'),
      Type.Literal('HIGH'),
    ]),
    minimum_score: Type.Integer(),
    name: Type.String(),
    refresh: Type.Union([
      Type.Literal('1H'),
      Type.Literal('6H'),
      Type.Literal('12H'),
      Type.Literal('1D'),
      Type.Literal('7D'),
      Type.Literal('30D'),
      Type.Literal('90D'),
      Type.Literal('180D'),
      Type.Literal('365D'),
    ]),
    self: Type.String(),
    source: Type.String(),
    time_ranges: Type.Array(Type.String()),
    updated_at: Type.Integer(),
    url: Type.String(),
  },
  { ref: 'v1__models__source__SourceOutput' },
)

export type V1ModelsSourceSourceOutput = Static<typeof V1ModelsSourceSourceOutputSchema>

export const SourceCollectionOutputSchema = Type.Object(
  { self: Type.String(), sources: Type.Array(V1ModelsSourceSourceOutputSchema) },
  { ref: 'SourceCollectionOutput' },
)

export type SourceCollectionOutput = Static<typeof SourceCollectionOutputSchema>

export const SourceTimeRangeOutputSchema = Type.Object(
  {
    items: Type.Integer(),
    lapse: Type.Union([
      Type.Literal('1H'),
      Type.Literal('6H'),
      Type.Literal('12H'),
      Type.Literal('1D'),
      Type.Literal('7D'),
      Type.Literal('30D'),
      Type.Literal('90D'),
      Type.Literal('180D'),
      Type.Literal('365D'),
    ]),
    risk: Type.Union([
      Type.Literal('UNKNOWN'),
      Type.Literal('LOW'),
      Type.Literal('MEDIUM'),
      Type.Literal('HIGH'),
    ]),
    score: Type.Integer(),
    self: Type.String(),
    source: Type.String(),
    updated_at: Type.Integer(),
  },
  { ref: 'SourceTimeRangeOutput' },
)

export type SourceTimeRangeOutput = Static<typeof SourceTimeRangeOutputSchema>

export const TokenOutputSchema = Type.Object(
  {
    created_at: Type.Integer(),
    last_minute_bucket_init_value: Type.Integer(),
    last_minute_bucket_refill_ratio: Type.Integer(),
    last_minute_bucket_refresh: Type.Integer(),
    last_minute_bucket_value: Type.Integer(),
    last_month_bucket_init_value: Type.Integer(),
    last_month_bucket_refresh: Type.Integer(),
    last_month_bucket_value: Type.Integer(),
    region_id: Type.String(),
    self: Type.String(),
    status: Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')]),
    updated_at: Type.Integer(),
  },
  { ref: 'TokenOutput' },
)

export type TokenOutput = Static<typeof TokenOutputSchema>

export const TypeOutputSchema = Type.Object(
  {
    code: Type.String(),
    description: Type.String(),
    type: Type.Union([
      Type.Literal('INTERACTIVE'),
      Type.Literal('CRAWLER'),
      Type.Literal('UNKNOWN'),
    ]),
  },
  { ref: 'TypeOutput' },
)

export type TypeOutput = Static<typeof TypeOutputSchema>

export const UAOutputSchema = Type.Object(
  {
    agent: Type.String(),
    classification: Type.Union([
      Type.Literal('CRAWLER'),
      Type.Literal('CLIENT'),
      Type.Literal('UNKNOWN'),
    ]),
    device: Type.String(),
    engine: Type.String(),
    family: Type.String(),
    frequent: Type.Union([
      Type.Literal('COMMON'),
      Type.Literal('RARE'),
      Type.Literal('VERY_RARE'),
      Type.Literal('UNKNOWN'),
    ]),
    latest: Type.String(),
    os: Type.String(),
    self: Type.Optional(Type.String()),
    string: Type.String(),
    type: Type.String(),
    vendor: Type.String(),
    version: Type.String(),
  },
  { ref: 'UAOutput' },
)

export type UAOutput = Static<typeof UAOutputSchema>

export const UACollectionOutputSchema = Type.Object(
  { results: Type.Array(UAOutputSchema), self: Type.String() },
  { ref: 'UACollectionOutput' },
)

export type UACollectionOutput = Static<typeof UACollectionOutputSchema>

export const VendorOutputSchema = Type.Object(
  { code: Type.String(), description: Type.String() },
  { ref: 'VendorOutput' },
)

export type VendorOutput = Static<typeof VendorOutputSchema>

export const HTTPBearerSecurityScheme = { scheme: 'bearer', type: 'http' }
