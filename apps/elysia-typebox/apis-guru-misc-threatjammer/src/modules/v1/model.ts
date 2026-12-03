import { t, type UnwrapSchema } from 'elysia'
import {
  AutonomousSystemRegistryOutputSchema,
  AutonomousSystemStatusOutputSchema,
} from '../../components/schemas'

export const V1Model = {
  create_private_allowlist_of_the_user_v1_allowlist_private_postResponse200: t.String({
    format: 'uuid',
    title: 'Response Create Private Allowlist Of The User V1 Allowlist Private Post',
  }),
  get_all_private_allowlists_by_resource_type_v1_allowlist_private_all__resource_type__getParams:
    t.Object({
      resource_type: t.UnionEnum(
        ['cidr', 'country', 'continent', 'as', 'datacenter', 'useragent'],
        { title: 'Resource Type', default: undefined },
      ),
    }),
  query_resource_denylists_v1_allowlist_private_ip__address__getParams: t.Object({
    address: t.Union([t.String({ format: 'ipv4' }), t.String({ format: 'ipv6' })], {
      title: 'Address',
    }),
  }),
  get_single_allowlist_v1_allowlist_private__allowlist_id__getParams: t.Object({
    allowlist_id: t.String({ format: 'uuid', title: 'Allowlist Id' }),
  }),
  update_private_allowlist_of_the_user_v1_allowlist_private__allowlist_id__putParams: t.Object({
    allowlist_id: t.String({ format: 'uuid', title: 'Allowlist Id' }),
  }),
  update_private_allowlist_of_the_user_v1_allowlist_private__allowlist_id__putResponse200:
    t.Unknown(),
  delete_the_allowlist_v1_allowlist_private__allowlist_id__deleteParams: t.Object({
    allowlist_id: t.String({ format: 'uuid', title: 'Allowlist Id' }),
  }),
  delete_the_allowlist_v1_allowlist_private__allowlist_id__deleteResponse200: t.Unknown(),
  get_allowlist_content_v1_allowlist_private__allowlist_id__content_getParams: t.Object({
    allowlist_id: t.String({ format: 'uuid', title: 'Allowlist Id' }),
  }),
  update_private_content_of_the_allowlist_of_the_user_v1_allowlist_private__allowlist_id__content_putParams:
    t.Object({ allowlist_id: t.String({ format: 'uuid', title: 'Allowlist Id' }) }),
  update_private_content_of_the_allowlist_of_the_user_v1_allowlist_private__allowlist_id__content_putResponse200:
    t.Unknown(),
  delete_the_allowlist_content_v1_allowlist_private__allowlist_id__content_deleteParams: t.Object({
    allowlist_id: t.String({ format: 'uuid', title: 'Allowlist Id' }),
  }),
  delete_the_allowlist_content_v1_allowlist_private__allowlist_id__content_deleteResponse200:
    t.Unknown(),
  change_status_of_the_origin_allowlist_v1_allowlist_private__allowlist_id__origin_putParams:
    t.Object({ allowlist_id: t.String({ format: 'uuid', title: 'Allowlist Id' }) }),
  change_status_of_the_origin_allowlist_v1_allowlist_private__allowlist_id__origin_putResponse200:
    t.Unknown(),
  get_all_public_allowlists_by_resource_type_v1_allowlist_public_all__resource_type__getParams:
    t.Object({
      resource_type: t.UnionEnum(
        ['cidr', 'country', 'continent', 'as', 'datacenter', 'useragent'],
        { title: 'Resource Type', default: undefined },
      ),
    }),
  query_resource_allowlists_v1_allowlist_public_ip__address__getParams: t.Object({
    address: t.Union([t.String({ format: 'ipv4' }), t.String({ format: 'ipv6' })], {
      title: 'Address',
    }),
  }),
  get_all_owned_allowlists_by_resource_type_v1_allowlist_public_owned__resource_type__getParams:
    t.Object({
      resource_type: t.UnionEnum(
        ['cidr', 'country', 'continent', 'as', 'datacenter', 'useragent'],
        { title: 'Resource Type', default: undefined },
      ),
    }),
  get_single_allowlist_v1_allowlist_public__allowlist_id__getParams: t.Object({
    allowlist_id: t.String({ format: 'uuid', title: 'Allowlist Id' }),
  }),
  change_status_of_the_allowlist_v1_allowlist_public__allowlist_id__putParams: t.Object({
    allowlist_id: t.String({ format: 'uuid', title: 'Allowlist Id' }),
  }),
  change_status_of_the_allowlist_v1_allowlist_public__allowlist_id__putResponse200: t.Unknown(),
  delete_the_allowlist_v1_allowlist_public__allowlist_id__deleteParams: t.Object({
    allowlist_id: t.String({ format: 'uuid', title: 'Allowlist Id' }),
  }),
  delete_the_allowlist_v1_allowlist_public__allowlist_id__deleteResponse200: t.Unknown(),
  change_status_of_the_origin_allowlist_v1_allowlist_public__allowlist_id__origin_putParams:
    t.Object({ allowlist_id: t.String({ format: 'uuid', title: 'Allowlist Id' }) }),
  change_status_of_the_origin_allowlist_v1_allowlist_public__allowlist_id__origin_putResponse200:
    t.Unknown(),
  query_IP_address_network_information_v1_asn_ip__ip_address__getParams: t.Object({
    ip_address: t.String({ title: 'Ip Address' }),
  }),
  query_registry_names_v1_asn_registry_all_getResponse200: t.Array(
    AutonomousSystemRegistryOutputSchema,
    { title: 'Response Query Registry Names V1 Asn Registry All Get' },
  ),
  query_registry_by_the_name_v1_asn_registry__code__getParams: t.Object({
    code: t.UnionEnum(['iana', 'arin', 'ripencc', 'afrinic', 'apnic', 'lacnic'], {
      title: 'Code',
      default: undefined,
    }),
  }),
  query_status_names_v1_asn_status_all_getResponse200: t.Array(AutonomousSystemStatusOutputSchema, {
    title: 'Response Query Status Names V1 Asn Status All Get',
  }),
  query_status_by_the_name_v1_asn_status__code__getParams: t.Object({
    code: t.UnionEnum(['assigned', 'reserved', 'available', 'allocated'], {
      title: 'Code',
      default: undefined,
    }),
  }),
  query_asn_v1_asn__number__getParams: t.Object({
    number: t.Integer({ maximum: 9007199254740991, title: 'Number' }),
  }),
  query_asn_prefixes_list_v1_asn__number__prefixes_getParams: t.Object({
    number: t.Integer({ maximum: 9007199254740991, title: 'Number' }),
  }),
  assess_ip_set_v1_assess_ip_postBody: t.Array(t.String(), {
    minItems: 1,
    maxItems: 500,
    uniqueItems: true,
    title: 'Addresses',
  }),
  assess_ip_set_csv_v1_assess_ip_csv_postQuery: t.Object({
    strict_parse: t.Optional(
      t.Boolean({
        title: 'Strict Parse',
        description:
          'When `true`, if any IP address entry in the file is malformed, the assessment is canceled. If `false`, the malformed IP addresses are ignored. Default is `false`.',
        default: false,
      }),
    ),
  }),
  assess_ip_set_csv_v1_assess_ip_csv_postBody: t.Form(
    {
      csv_file: t.File({
        title: 'CSV File upload',
        description: 'The CSV file with the IP addresses',
      }),
    },
    { title: 'Body_assess_ip_set_csv_v1_assess_ip_csv_post' },
  ),
  assess_ip_v1_assess_ip__ip_address__getParams: t.Object({
    ip_address: t.String({ title: 'Ip Address' }),
  }),
  query_IP_address_network_information_v1_datacenter_ip__ip_address__getParams: t.Object({
    ip_address: t.String({ title: 'Ip Address' }),
  }),
  query_datacenter_v1_datacenter__datacenter_id__getParams: t.Object({
    datacenter_id: t.String({ pattern: '^[A-Z0-9_]+', title: 'Datacenter Id' }),
  }),
  query_datacenter_prefixes_list_v1_datacenter__datacenter_id__prefixes_getParams: t.Object({
    datacenter_id: t.String({ title: 'Datacenter Id' }),
  }),
  query_datataset_information_of_the_resource_type_v1_dataset_ip__name__getParams: t.Object({
    name: t.String({ pattern: '^([A-Z0-9\\_]+)$', title: 'Name' }),
  }),
  create_private_denylist_of_the_user_v1_denylist_private_postResponse200: t.String({
    format: 'uuid',
    title: 'Response Create Private Denylist Of The User V1 Denylist Private Post',
  }),
  get_all_private_denylists_by_resource_type_v1_denylist_private_all__resource_type__getParams:
    t.Object({
      resource_type: t.UnionEnum(
        ['cidr', 'country', 'continent', 'as', 'datacenter', 'useragent'],
        { title: 'Resource Type', default: undefined },
      ),
    }),
  query_resource_denylists_v1_denylist_private_ip__address__getParams: t.Object({
    address: t.Union([t.String({ format: 'ipv4' }), t.String({ format: 'ipv6' })], {
      title: 'Address',
    }),
  }),
  get_single_denylist_v1_denylist_private__denylist_id__getParams: t.Object({
    denylist_id: t.String({ format: 'uuid', title: 'Denylist Id' }),
  }),
  update_private_denylist_of_the_user_v1_denylist_private__denylist_id__putParams: t.Object({
    denylist_id: t.String({ format: 'uuid', title: 'Denylist Id' }),
  }),
  update_private_denylist_of_the_user_v1_denylist_private__denylist_id__putResponse200: t.Unknown(),
  delete_the_denylist_v1_denylist_private__denylist_id__deleteParams: t.Object({
    denylist_id: t.String({ format: 'uuid', title: 'Denylist Id' }),
  }),
  delete_the_denylist_v1_denylist_private__denylist_id__deleteResponse200: t.Unknown(),
  get_denylist_content_v1_denylist_private__denylist_id__content_getParams: t.Object({
    denylist_id: t.String({ format: 'uuid', title: 'Denylist Id' }),
  }),
  update_private_content_of_the_denylist_of_the_user_v1_denylist_private__denylist_id__content_putParams:
    t.Object({ denylist_id: t.String({ format: 'uuid', title: 'Denylist Id' }) }),
  update_private_content_of_the_denylist_of_the_user_v1_denylist_private__denylist_id__content_putResponse200:
    t.Unknown(),
  delete_the_denylist_content_v1_denylist_private__denylist_id__content_deleteParams: t.Object({
    denylist_id: t.String({ format: 'uuid', title: 'Denylist Id' }),
  }),
  delete_the_denylist_content_v1_denylist_private__denylist_id__content_deleteResponse200:
    t.Unknown(),
  change_status_of_the_origin_denylist_v1_denylist_private__denylist_id__origin_putParams: t.Object(
    { denylist_id: t.String({ format: 'uuid', title: 'Denylist Id' }) },
  ),
  change_status_of_the_origin_denylist_v1_denylist_private__denylist_id__origin_putResponse200:
    t.Unknown(),
  get_all_public_denylists_by_resource_type_v1_denylist_public_all__resource_type__getParams:
    t.Object({
      resource_type: t.UnionEnum(
        ['cidr', 'country', 'continent', 'as', 'datacenter', 'useragent'],
        { title: 'Resource Type', default: undefined },
      ),
    }),
  query_resource_denylists_v1_denylist_public_ip__address__getParams: t.Object({
    address: t.Union([t.String({ format: 'ipv4' }), t.String({ format: 'ipv6' })], {
      title: 'Address',
    }),
  }),
  get_all_owned_denylists_by_resource_type_v1_denylist_public_owned__resource_type__getParams:
    t.Object({
      resource_type: t.UnionEnum(
        ['cidr', 'country', 'continent', 'as', 'datacenter', 'useragent'],
        { title: 'Resource Type', default: undefined },
      ),
    }),
  get_single_denylist_v1_denylist_public__denylist_id__getParams: t.Object({
    denylist_id: t.String({ format: 'uuid', title: 'Denylist Id' }),
  }),
  change_status_of_the_denylist_v1_denylist_public__denylist_id__putParams: t.Object({
    denylist_id: t.String({ format: 'uuid', title: 'Denylist Id' }),
  }),
  change_status_of_the_denylist_v1_denylist_public__denylist_id__putResponse200: t.Unknown(),
  delete_the_denylist_v1_denylist_public__denylist_id__deleteParams: t.Object({
    denylist_id: t.String({ format: 'uuid', title: 'Denylist Id' }),
  }),
  delete_the_denylist_v1_denylist_public__denylist_id__deleteResponse200: t.Unknown(),
  change_status_of_the_origin_denylist_v1_denylist_public__denylist_id__origin_putParams: t.Object({
    denylist_id: t.String({ format: 'uuid', title: 'Denylist Id' }),
  }),
  change_status_of_the_origin_denylist_v1_denylist_public__denylist_id__origin_putResponse200:
    t.Unknown(),
  query_all_the_ip_addresses_reported_by_the_user_v1_denylist_reported_ip_getQuery: t.Object({
    dataset: t.Optional(
      t.String({
        pattern: '^([A-Z0-9\\_]+)$',
        title: 'Dataset',
        description:
          'The dataset list type to filter for. Must be uppercase, numbers and underscore',
      }),
    ),
    reported_before: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Reported Before',
        description:
          'Restricts the result displaying only the IP addresses reported before `reported_before`. It must be a UNIX timestamp in seconds.',
      }),
    ),
    reported_after: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Reported After',
        description:
          'Restricts the result displaying only the IP addresses reported after `reported_after`. It must be a UNIX timestamp in seconds.',
      }),
    ),
    expires_before: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Expires Before',
        description:
          'Restricts the result displaying only the IP addresses that will expire before `expires_before`. It must be a UNIX timestamp in seconds greater than the current UNIX timestamp.',
      }),
    ),
    expires_after: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Expires After',
        description:
          'Restricts the result displaying only the IP addresses that will expire after `expires_after`. It must be a UNIX timestamp in seconds greater than the current UNIX timestamp.',
      }),
    ),
    greater_than: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Greater Than',
        description:
          'Restricts the result displaying only the IP addresses reported more times than `greater_than`. It must be an integer greater than 0.',
      }),
    ),
    less_than: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Less Than',
        description:
          'Restricts the result displaying only the IP addresses reported less times than `less_than`. It must be an integer greater than 1.',
      }),
    ),
    ip_protocol_version: t.Optional(
      t.UnionEnum(['ALL', 'IPV4', 'IPV6'], {
        title: 'Ip Protocol Version',
        description:
          'Restrict the result displaying the IP protocol version requested (IPV4 or IPV6) or both (ALL). Some output formats MUST filter by IP protocol version first.',
        default: 'ALL',
      }),
    ),
    output_format: t.Optional(
      t.UnionEnum(['JSON', 'CSV', 'AWS-WAF'], {
        title: 'Output Format',
        description: 'The output format of the datasets.',
        default: 'JSON',
      }),
    ),
  }),
  delete_all_ip_addresses_reported_by_the_user_v1_denylist_reported_ip_all_deleteResponse200:
    t.Unknown(),
  query_an_ip_addresses_reported_by_the_user_v1_denylist_reported_ip__ip_address__getParams:
    t.Object({ ip_address: t.String({ title: 'Ip Address' }) }),
  delete_an_ip_address_reported_by_the_user_v1_denylist_reported_ip__ip_address__deleteParams:
    t.Object({ ip_address: t.String({ title: 'Ip Address' }) }),
  delete_an_ip_address_reported_by_the_user_v1_denylist_reported_ip__ip_address__deleteResponse200:
    t.Unknown(),
  geolocate_ip_set_v1_geo_postBody: t.Array(t.String(), {
    minItems: 1,
    maxItems: 500,
    uniqueItems: true,
    title: 'Addresses',
  }),
  assess_ip_set_csv_v1_geo_csv_postQuery: t.Object({
    strict_parse: t.Optional(
      t.Boolean({
        title: 'Strict Parse',
        description:
          'When `true`, if any IP address entry in the file is malformed, the assessment is canceled. If `false`, the malformed IP addresses are ignored. Default is `false`.',
        default: false,
      }),
    ),
  }),
  assess_ip_set_csv_v1_geo_csv_postBody: t.Form(
    {
      csv_file: t.File({
        title: 'CSV File upload',
        description: 'The CSV file with the IP addresses',
      }),
    },
    { title: 'Body_assess_ip_set_csv_v1_geo_csv_post' },
  ),
  geolocate_ip_v1_geo__ip_address__getParams: t.Object({
    ip_address: t.String({ title: 'Ip Address' }),
  }),
  log_change_id_v1_log_ip_id__logchange_id__getParams: t.Object({
    logchange_id: t.Integer({ maximum: 9007199254740991, title: 'Logchange Id' }),
  }),
  logchanges_ip_v1_log_ip__ip_address__getParams: t.Object({
    ip_address: t.String({
      title: 'IP Address',
      description: 'The IPv4 or IPv6 address to asses the risk',
    }),
  }),
  logchanges_ip_v1_log_ip__ip_address__getQuery: t.Object({
    dataset: t.Optional(
      t.String({
        pattern: '^([A-Z0-9\\_]+)$',
        title: 'Dataset',
        description: 'The name of the dataset to restrict the query',
      }),
    ),
    logged_after: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Entry logged after timestamp',
        description:
          'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after this value.',
      }),
    ),
  }),
  query_origin_information_v1_origin_getQuery: t.Object({
    query: t.String({ title: 'Origin', description: 'The origin site to query' }),
  }),
  update_configuration_origin_v1_origin_putResponse200: t.Object(
    {},
    { title: 'Response Update Configuration Origin V1 Origin Put' },
  ),
  query_origin_address_status_information_v1_origin_addresses_getQuery: t.Object({
    query: t.String({ title: 'Origin', description: 'The origin site to query' }),
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page number',
        description: 'The page to be returned',
        default: 1,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'The number of items per page',
        default: 20,
      }),
    ),
  }),
  query_origin_traffic_client_v1_origin_client_analysis_getQuery: t.Object({
    query: t.String({ title: 'Origin', description: 'The origin site to query' }),
    interval: t.Literal('HOURLY', {
      title: 'Interval',
      description: 'The data inteval to aggregate the result dataset',
    }),
    from_timestamp: t.Integer({
      maximum: 9007199254740991,
      title: 'From Timestamp',
      description:
        'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after or equal to this value.',
    }),
    to_timestamp: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'To Timestamp',
        description:
          'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged before this value.',
      }),
    ),
  }),
  query_origin_cookie_id_status_information_v1_origin_cookies_getQuery: t.Object({
    query: t.String({ title: 'Origin', description: 'The origin site to query' }),
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page number',
        description: 'The page to be returned',
        default: 1,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'The number of items per page',
        default: 20,
      }),
    ),
  }),
  query_origin_scripts_v1_origin_scripts_getQuery: t.Object({
    query: t.String({ title: 'Origin', description: 'The origin site to query' }),
  }),
  query_origin_status_v1_origin_status_postQuery: t.Object({
    query: t.String({ title: 'Origin', description: 'The origin site to query' }),
  }),
  query_origin_status_detail_v1_origin_status_detail__status_id__getParams: t.Object({
    status_id: t.UnionEnum(['pass', 'block', 'challenge', 'bypass', 'ignore'], {
      title: 'Status ID',
      description: 'The status id to query the details',
      default: undefined,
    }),
  }),
  query_origin_traffic_analysis_v1_origin_traffic_analysis_getQuery: t.Object({
    query: t.String({ title: 'Origin', description: 'The origin site to query' }),
    interval: t.Literal('HOURLY', {
      title: 'Interval',
      description: 'The data inteval to aggregate the result dataset',
    }),
    from_timestamp: t.Integer({
      maximum: 9007199254740991,
      title: 'From Timestamp',
      description:
        'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after or equal to this value.',
    }),
    to_timestamp: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'To Timestamp',
        description:
          'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged before this value.',
      }),
    ),
  }),
  delete_token_v1_origin_token_deleteResponse200: t.Unknown(),
  disable_origin_token_v1_origin_token_disable_putResponse200: t.Unknown(),
  enable_origin_token_v1_origin_token_enable_putResponse200: t.Unknown(),
  get_source_info_v1_source_ip__source__getParams: t.Object({
    source: t.String({ pattern: '^([A-Z0-9\\_]+)$', title: 'Source' }),
  }),
  get_source_and_timerange_info_v1_source_ip__source__range__time_range__getParams: t.Object({
    source: t.String({ pattern: '^([A-Z0-9\\_]+)$', title: 'Source' }),
    time_range: t.UnionEnum(['1H', '6H', '12H', '1D', '7D', '30D', '90D', '180D', '365D'], {
      title: 'Time Range',
      default: undefined,
    }),
  }),
  query_token_activity_v1_token_activity_getQuery: t.Object({
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page number',
        description: 'The page to be returned',
        default: 1,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'The number of items per page',
        default: 20,
      }),
    ),
  }),
  parse_user_agents_v1_ua_postBody: t.Array(t.String(), {
    minItems: 1,
    maxItems: 100,
    uniqueItems: true,
    title: 'User Agents',
  }),
  parse_user_agents_csv_v1_ua_csv_postBody: t.Form(
    {
      csv_file: t.File({
        title: 'CSV File upload',
        description: 'The CSV file with the User Agents to parse',
      }),
    },
    { title: 'Body_parse_user_agents_csv_v1_ua_csv_post' },
  ),
  query_device_by_code_v1_ua_device__code__getParams: t.Object({
    code: t.String({ pattern: '^[A-Z0-9_]+', title: 'Code' }),
  }),
  query_family_by_code_v1_ua_family__code__getParams: t.Object({
    code: t.String({ pattern: '^[A-Z0-9_]+', title: 'Code' }),
  }),
  query_os_by_code_v1_ua_os__code__getParams: t.Object({
    code: t.String({ pattern: '^[A-Z0-9_]+', title: 'Code' }),
  }),
  query_type_by_code_v1_ua_type__code__getParams: t.Object({
    code: t.String({ pattern: '^[A-Z0-9_]+', title: 'Code' }),
  }),
  query_vendor_by_code_v1_ua_vendor__code__getParams: t.Object({
    code: t.String({ pattern: '^[A-Z0-9_]+', title: 'Code' }),
  }),
  parse_user_agent_v1_ua__user_agent_urlencoded__getParams: t.Object({
    user_agent_urlencoded: t.String({ title: 'User Agent Urlencoded' }),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
