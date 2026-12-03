import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AclListCollectionOutputSchema,
  ActivityCollectionOutputSchema,
  AutonomousSystemOutputSchema,
  AutonomousSystemPrefixOutputSchema,
  AutonomousSystemPrefixesOutputSchema,
  AutonomousSystemRegistryOutputSchema,
  AutonomousSystemStatusOutputSchema,
  BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePostSchema,
  BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePostSchema,
  BodyDeleteTokenV1OriginTokenDeleteSchema,
  BodyDisableOriginTokenV1OriginTokenDisablePutSchema,
  BodyEnableOriginTokenV1OriginTokenEnablePutSchema,
  BodyQueryAsnPrefixInformationV1AsnPrefixPostSchema,
  BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPostSchema,
  BodyQueryOriginTokenInfoV1OriginTokenPostSchema,
  BodyUpdateConfigurationOriginV1OriginPutSchema,
  DatacenterOutputSchema,
  DatacenterPrefixOutputSchema,
  DatacenterPrefixesOutputSchema,
  DatasetTypeCollectionOutputSchema,
  DatasetTypeOutputSchema,
  DeviceOutputSchema,
  FamilyOutputSchema,
  GeoIPCollectionOutputSchema,
  GeoIPOutputSchema,
  IPAssessmentCollectionOutputSchema,
  IPAssessmentOutputSchema,
  IPListCollectionOutputSchema,
  IPListOutputSchema,
  IPLogCollectionOutputSchema,
  IPLogOutputSchema,
  OSOutputSchema,
  OriginAddressStatusCollectionOutputSchema,
  OriginClientAnalysisCollectionOutputSchema,
  OriginCollectionOutputSchema,
  OriginCookieIdStatusCollectionOutputSchema,
  OriginOutputSchema,
  OriginScriptsOutputSchema,
  OriginStatusDetailsCollectionOutputSchema,
  OriginStatusDetailsOutputSchema,
  OriginStatusOutputSchema,
  OriginTokenCollectionOutputSchema,
  OriginTokenInputSchema,
  OriginTokenOutputSchema,
  OriginTrafficAnalysisCollectionOutputSchema,
  PrivateAclGroupListCollectionOutputSchema,
  PrivateAclGroupListOutputSchema,
  PrivateAclListCollectionOutputSchema,
  PublicAclGroupListCollectionOutputSchema,
  PublicAclGroupListOutputSchema,
  SourceCollectionOutputSchema,
  SourceTimeRangeOutputSchema,
  TokenOutputSchema,
  TypeOutputSchema,
  UACollectionOutputSchema,
  UAOutputSchema,
  V1ModelsSourceSourceOutputSchema,
  VendorOutputSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1AllowlistPrivate: t.procedure
    .input(BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePostSchema)
    .output(type('string.uuid'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPrivateAll: t.procedure
    .output(PrivateAclGroupListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPrivateAllResourceType: t.procedure
    .input(
      type({
        resource_type: "'cidr' | 'country' | 'continent' | 'as' | 'datacenter' | 'useragent'",
      }),
    )
    .output(PrivateAclGroupListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPrivateIpAddress: t.procedure
    .input(type({ address: 'string.ip.v4 | string.ip.v6' }))
    .output(AclListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPrivateAllowlistId: t.procedure
    .input(type({ allowlist_id: 'string.uuid' }))
    .output(PrivateAclGroupListOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AllowlistPrivateAllowlistId: t.procedure
    .input(
      type({
        allowlist_id: 'string.uuid',
        'description?': type('string').describe('The human readable full description of the list'),
        'name?': type('string').describe('The name of the list'),
        'tags?': type(type('string').and(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/))
          .array()
          .describe('The list of tags to associate with the list'),
        'ttl?': type('number.integer').describe(
          'Optional. The Time To Live (TTL) of a resource in the list in seconds.',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AllowlistPrivateAllowlistId: t.procedure
    .input(type({ allowlist_id: 'string.uuid' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPrivateAllowlistIdContent: t.procedure
    .input(type({ allowlist_id: 'string.uuid' }))
    .output(PrivateAclListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AllowlistPrivateAllowlistIdContent: t.procedure
    .input(
      type({
        allowlist_id: 'string.uuid',
        'append?': type('string[]').describe(
          'The name of the resources to append to the allowlist',
        ),
        'remove?': type('string[]').describe(
          'The name of the resources to remove from the allowlist',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AllowlistPrivateAllowlistIdContent: t.procedure
    .input(type({ allowlist_id: 'string.uuid' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AllowlistPrivateAllowlistIdOrigin: t.procedure
    .input(
      type({
        allowlist_id: 'string.uuid',
        origin: type('string.url')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'))
          .describe('The protocol and domain of the origin to change the status'),
        status: type("'ACTIVE' | 'INACTIVE' | 'DELETED'").describe(
          'The status of the list. ACTIVE, INACTIVE, DELETED',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPublicAll: t.procedure
    .output(PublicAclGroupListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPublicAllResourceType: t.procedure
    .input(
      type({
        resource_type: "'cidr' | 'country' | 'continent' | 'as' | 'datacenter' | 'useragent'",
      }),
    )
    .output(PublicAclGroupListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPublicIpAddress: t.procedure
    .input(type({ address: 'string.ip.v4 | string.ip.v6' }))
    .output(AclListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPublicOwned: t.procedure
    .output(PublicAclGroupListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPublicOwnedResourceType: t.procedure
    .input(
      type({
        resource_type: "'cidr' | 'country' | 'continent' | 'as' | 'datacenter' | 'useragent'",
      }),
    )
    .output(PublicAclGroupListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPublicAllowlistId: t.procedure
    .input(type({ allowlist_id: 'string.uuid' }))
    .output(PublicAclGroupListOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AllowlistPublicAllowlistId: t.procedure
    .input(
      type({
        allowlist_id: 'string.uuid',
        status: type("'ACTIVE' | 'INACTIVE'").describe(
          'The status of the list. ACTIVE or INACTIVE',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AllowlistPublicAllowlistId: t.procedure
    .input(type({ allowlist_id: 'string.uuid' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AllowlistPublicAllowlistIdOrigin: t.procedure
    .input(
      type({
        allowlist_id: 'string.uuid',
        origin: type('string.url')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'))
          .describe('The protocol and domain of the origin to change the status'),
        status: type("'ACTIVE' | 'INACTIVE' | 'DELETED'").describe(
          'The status of the list. ACTIVE, INACTIVE, DELETED',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AsnIpIpAddress: t.procedure
    .input(type({ ip_address: 'string' }))
    .output(AutonomousSystemPrefixOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AsnPrefix: t.procedure
    .input(BodyQueryAsnPrefixInformationV1AsnPrefixPostSchema)
    .output(AutonomousSystemPrefixOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AsnRegistryAll: t.procedure
    .output(type(AutonomousSystemRegistryOutputSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AsnRegistryCode: t.procedure
    .input(type({ code: "'iana' | 'arin' | 'ripencc' | 'afrinic' | 'apnic' | 'lacnic'" }))
    .output(AutonomousSystemRegistryOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AsnStatusAll: t.procedure
    .output(type(AutonomousSystemStatusOutputSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AsnStatusCode: t.procedure
    .input(type({ code: "'assigned' | 'reserved' | 'available' | 'allocated'" }))
    .output(AutonomousSystemStatusOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AsnNumber: t.procedure
    .input(type({ number: 'number.integer' }))
    .output(AutonomousSystemOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AsnNumberPrefixes: t.procedure
    .input(type({ number: 'number.integer' }))
    .output(AutonomousSystemPrefixesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AssessIp: t.procedure
    .input(
      type('string[]')
        .and(type('1 <= unknown[] <= 500'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .output(IPAssessmentCollectionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AssessIpCsv: t.procedure
    .input(
      type({
        'strict_parse?': type('boolean').describe(
          'When `true`, if any IP address entry in the file is malformed, the assessment is canceled. If `false`, the malformed IP addresses are ignored. Default is `false`.',
        ),
      }),
    )
    .output(IPAssessmentCollectionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AssessIpIpAddress: t.procedure
    .input(type({ ip_address: 'string' }))
    .output(IPAssessmentOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatacenterIpIpAddress: t.procedure
    .input(type({ ip_address: 'string' }))
    .output(DatacenterPrefixOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DatacenterPrefix: t.procedure
    .input(BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPostSchema)
    .output(DatacenterPrefixOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatacenterDatacenterId: t.procedure
    .input(type({ datacenter_id: type('string').and(/^[A-Z0-9_]+/) }))
    .output(DatacenterOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatacenterDatacenterIdPrefixes: t.procedure
    .input(type({ datacenter_id: 'string' }))
    .output(DatacenterPrefixesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetIp: t.procedure.output(DatasetTypeCollectionOutputSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1DatasetIpName: t.procedure
    .input(type({ name: type('string').and(/^([A-Z0-9\_]+)$/) }))
    .output(DatasetTypeOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DenylistPrivate: t.procedure
    .input(BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePostSchema)
    .output(type('string.uuid'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPrivateAll: t.procedure
    .output(PrivateAclGroupListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPrivateAllResourceType: t.procedure
    .input(
      type({
        resource_type: "'cidr' | 'country' | 'continent' | 'as' | 'datacenter' | 'useragent'",
      }),
    )
    .output(PrivateAclGroupListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPrivateIpAddress: t.procedure
    .input(type({ address: 'string.ip.v4 | string.ip.v6' }))
    .output(AclListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPrivateDenylistId: t.procedure
    .input(type({ denylist_id: 'string.uuid' }))
    .output(PrivateAclGroupListOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DenylistPrivateDenylistId: t.procedure
    .input(
      type({
        denylist_id: 'string.uuid',
        'description?': type('string').describe('The human readable full description of the list'),
        'name?': type('string').describe('The name of the list'),
        'tags?': type(type('string').and(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/))
          .array()
          .describe('The list of tags to associate with the list'),
        'ttl?': type('number.integer').describe(
          'Optional. The Time To Live (TTL) of a resource in the list in seconds.',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DenylistPrivateDenylistId: t.procedure
    .input(type({ denylist_id: 'string.uuid' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPrivateDenylistIdContent: t.procedure
    .input(type({ denylist_id: 'string.uuid' }))
    .output(PrivateAclListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DenylistPrivateDenylistIdContent: t.procedure
    .input(
      type({
        denylist_id: 'string.uuid',
        'append?': type('string[]').describe('The name of the resources to append to the denylist'),
        'remove?': type('string[]').describe(
          'The name of the resources to remove from the denylist',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DenylistPrivateDenylistIdContent: t.procedure
    .input(type({ denylist_id: 'string.uuid' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DenylistPrivateDenylistIdOrigin: t.procedure
    .input(
      type({
        denylist_id: 'string.uuid',
        origin: type('string.url')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'))
          .describe('The protocol and domain of the origin to change the status'),
        status: type("'ACTIVE' | 'INACTIVE' | 'DELETED'").describe(
          'The status of the list. ACTIVE, INACTIVE, DELETED',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPublicAll: t.procedure.output(PublicAclGroupListCollectionOutputSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1DenylistPublicAllResourceType: t.procedure
    .input(
      type({
        resource_type: "'cidr' | 'country' | 'continent' | 'as' | 'datacenter' | 'useragent'",
      }),
    )
    .output(PublicAclGroupListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPublicIpAddress: t.procedure
    .input(type({ address: 'string.ip.v4 | string.ip.v6' }))
    .output(AclListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPublicOwned: t.procedure
    .output(PublicAclGroupListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPublicOwnedResourceType: t.procedure
    .input(
      type({
        resource_type: "'cidr' | 'country' | 'continent' | 'as' | 'datacenter' | 'useragent'",
      }),
    )
    .output(PublicAclGroupListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPublicDenylistId: t.procedure
    .input(type({ denylist_id: 'string.uuid' }))
    .output(PublicAclGroupListOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DenylistPublicDenylistId: t.procedure
    .input(
      type({
        denylist_id: 'string.uuid',
        status: type("'ACTIVE' | 'INACTIVE'").describe(
          'The status of the list. ACTIVE or INACTIVE',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DenylistPublicDenylistId: t.procedure
    .input(type({ denylist_id: 'string.uuid' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DenylistPublicDenylistIdOrigin: t.procedure
    .input(
      type({
        denylist_id: 'string.uuid',
        origin: type('string.url')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'))
          .describe('The protocol and domain of the origin to change the status'),
        status: type("'ACTIVE' | 'INACTIVE' | 'DELETED'").describe(
          'The status of the list. ACTIVE, INACTIVE, DELETED',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistReportedIp: t.procedure
    .input(
      type({
        'dataset?': type('string')
          .and(/^([A-Z0-9\_]+)$/)
          .describe(
            'The dataset list type to filter for. Must be uppercase, numbers and underscore',
          ),
        'reported_before?': type('number.integer').describe(
          'Restricts the result displaying only the IP addresses reported before `reported_before`. It must be a UNIX timestamp in seconds.',
        ),
        'reported_after?': type('number.integer').describe(
          'Restricts the result displaying only the IP addresses reported after `reported_after`. It must be a UNIX timestamp in seconds.',
        ),
        'expires_before?': type('number.integer').describe(
          'Restricts the result displaying only the IP addresses that will expire before `expires_before`. It must be a UNIX timestamp in seconds greater than the current UNIX timestamp.',
        ),
        'expires_after?': type('number.integer').describe(
          'Restricts the result displaying only the IP addresses that will expire after `expires_after`. It must be a UNIX timestamp in seconds greater than the current UNIX timestamp.',
        ),
        'greater_than?': type('number.integer').describe(
          'Restricts the result displaying only the IP addresses reported more times than `greater_than`. It must be an integer greater than 0.',
        ),
        'less_than?': type('number.integer').describe(
          'Restricts the result displaying only the IP addresses reported less times than `less_than`. It must be an integer greater than 1.',
        ),
        'ip_protocol_version?': type("'ALL' | 'IPV4' | 'IPV6'").describe(
          'Restrict the result displaying the IP protocol version requested (IPV4 or IPV6) or both (ALL). Some output formats MUST filter by IP protocol version first.',
        ),
        'output_format?': type("'JSON' | 'CSV' | 'AWS-WAF'").describe(
          'The output format of the datasets.',
        ),
      }),
    )
    .output(IPListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DenylistReportedIpAll: t.procedure.output(type('unknown')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1DenylistReportedIpIpAddress: t.procedure
    .input(type({ ip_address: 'string' }))
    .output(IPListOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DenylistReportedIpIpAddress: t.procedure
    .input(type({ ip_address: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Geo: t.procedure
    .input(
      type('string[]')
        .and(type('1 <= unknown[] <= 500'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .output(GeoIPCollectionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GeoCsv: t.procedure
    .input(
      type({
        'strict_parse?': type('boolean').describe(
          'When `true`, if any IP address entry in the file is malformed, the assessment is canceled. If `false`, the malformed IP addresses are ignored. Default is `false`.',
        ),
      }),
    )
    .output(GeoIPCollectionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GeoIpAddress: t.procedure
    .input(type({ ip_address: 'string' }))
    .output(GeoIPOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LogIpIdLogchangeId: t.procedure
    .input(type({ logchange_id: 'number.integer' }))
    .output(IPLogOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LogIpIpAddress: t.procedure
    .input(
      type({
        ip_address: type('string').describe('The IPv4 or IPv6 address to asses the risk'),
        'dataset?': type('string')
          .and(/^([A-Z0-9\_]+)$/)
          .describe('The name of the dataset to restrict the query'),
        'logged_after?': type('number.integer').describe(
          'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after this value.',
        ),
      }),
    )
    .output(IPLogCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Origin: t.procedure
    .input(type({ query: type('string').describe('The origin site to query') }))
    .output(OriginOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1Origin: t.procedure
    .input(BodyUpdateConfigurationOriginV1OriginPutSchema)
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OriginAddresses: t.procedure
    .input(
      type({
        query: type('string').describe('The origin site to query'),
        'page?': type('number.integer').describe('The page to be returned'),
        'page_size?': type('number.integer').describe('The number of items per page'),
      }),
    )
    .output(OriginAddressStatusCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OriginAll: t.procedure.output(OriginCollectionOutputSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1OriginClientAnalysis: t.procedure
    .input(
      type({
        query: type('string').describe('The origin site to query'),
        interval: type("'HOURLY'").describe('The data inteval to aggregate the result dataset'),
        from_timestamp: type('number.integer').describe(
          'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after or equal to this value.',
        ),
        'to_timestamp?': type('number.integer').describe(
          'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged before this value.',
        ),
      }),
    )
    .output(OriginClientAnalysisCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OriginCookies: t.procedure
    .input(
      type({
        query: type('string').describe('The origin site to query'),
        'page?': type('number.integer').describe('The page to be returned'),
        'page_size?': type('number.integer').describe('The number of items per page'),
      }),
    )
    .output(OriginCookieIdStatusCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OriginScripts: t.procedure
    .input(type({ query: type('string').describe('The origin site to query') }))
    .output(OriginScriptsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OriginStatus: t.procedure
    .input(
      type({
        query: type('string').describe('The origin site to query'),
        'address?': type('string.ip.v4 | string.ip.v6').describe(
          'The IP address to query the status',
        ),
        'cookie_id?': type('string.uuid').describe('The cookie id to query the status'),
      }),
    )
    .output(OriginStatusOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OriginStatusDetailStatusId: t.procedure
    .input(
      type({
        status_id: type("'pass' | 'block' | 'challenge' | 'bypass' | 'ignore'").describe(
          'The status id to query the details',
        ),
      }),
    )
    .output(OriginStatusDetailsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OriginStatusDetails: t.procedure
    .output(OriginStatusDetailsCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OriginTrafficAnalysis: t.procedure
    .input(
      type({
        query: type('string').describe('The origin site to query'),
        interval: type("'HOURLY'").describe('The data inteval to aggregate the result dataset'),
        from_timestamp: type('number.integer').describe(
          'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after or equal to this value.',
        ),
        'to_timestamp?': type('number.integer').describe(
          'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged before this value.',
        ),
      }),
    )
    .output(OriginTrafficAnalysisCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OriginToken: t.procedure
    .input(BodyQueryOriginTokenInfoV1OriginTokenPostSchema)
    .output(OriginTokenOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OriginToken: t.procedure
    .input(BodyDeleteTokenV1OriginTokenDeleteSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OriginTokenAll: t.procedure.output(OriginTokenCollectionOutputSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1OriginTokenDisable: t.procedure
    .input(BodyDisableOriginTokenV1OriginTokenDisablePutSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OriginTokenEnable: t.procedure
    .input(BodyEnableOriginTokenV1OriginTokenEnablePutSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OriginTokenNew: t.procedure
    .input(OriginTokenInputSchema)
    .output(OriginTokenOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourceIp: t.procedure.output(SourceCollectionOutputSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1SourceIpSource: t.procedure
    .input(type({ source: type('string').and(/^([A-Z0-9\_]+)$/) }))
    .output(V1ModelsSourceSourceOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourceIpSourceRangeTimeRange: t.procedure
    .input(
      type({
        source: type('string').and(/^([A-Z0-9\_]+)$/),
        time_range: "'1H' | '6H' | '12H' | '1D' | '7D' | '30D' | '90D' | '180D' | '365D'",
      }),
    )
    .output(SourceTimeRangeOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Token: t.procedure.output(TokenOutputSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TokenActivity: t.procedure
    .input(
      type({
        'page?': type('number.integer').describe('The page to be returned'),
        'page_size?': type('number.integer').describe('The number of items per page'),
      }),
    )
    .output(ActivityCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Ua: t.procedure
    .input(
      type('string[]')
        .and(type('1 <= unknown[] <= 100'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .output(UACollectionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UaCsv: t.procedure.output(UACollectionOutputSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1UaDeviceCode: t.procedure
    .input(type({ code: type('string').and(/^[A-Z0-9_]+/) }))
    .output(DeviceOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UaFamilyCode: t.procedure
    .input(type({ code: type('string').and(/^[A-Z0-9_]+/) }))
    .output(FamilyOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UaOsCode: t.procedure
    .input(type({ code: type('string').and(/^[A-Z0-9_]+/) }))
    .output(OSOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UaTypeCode: t.procedure
    .input(type({ code: type('string').and(/^[A-Z0-9_]+/) }))
    .output(TypeOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UaVendorCode: t.procedure
    .input(type({ code: type('string').and(/^[A-Z0-9_]+/) }))
    .output(VendorOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UaUserAgentUrlencoded: t.procedure
    .input(type({ user_agent_urlencoded: 'string' }))
    .output(UAOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
