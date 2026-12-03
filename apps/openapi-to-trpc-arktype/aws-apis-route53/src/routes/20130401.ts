import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const _20130401Router = t.router({
  post20130401KeysigningkeyHostedZoneIdNameActivate: t.procedure
    .input(
      type({
        HostedZoneId: type('string').narrow(
          (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
        ),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401HostedzoneIdAssociatevpc: t.procedure
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401CidrcollectionCidrCollectionId: t.procedure
    .input(
      type({
        CidrCollectionId: type('string').and(/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/),
        'nexttoken?': type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
        'maxresults?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401CidrcollectionCidrCollectionId: t.procedure
    .input(
      type({ CidrCollectionId: type('string').and(/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20130401CidrcollectionCidrCollectionId: t.procedure
    .input(
      type({ CidrCollectionId: type('string').and(/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401HostedzoneIdRrset: t.procedure
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401TagsResourceTypeResourceId: t.procedure
    .input(
      type({
        ResourceType: "'healthcheck' | 'hostedzone'",
        ResourceId: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401TagsResourceTypeResourceId: t.procedure
    .input(
      type({
        ResourceType: "'healthcheck' | 'hostedzone'",
        ResourceId: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Cidrcollection: t.procedure
    .input(
      type({
        'nexttoken?': type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
        'maxresults?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401Cidrcollection: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20130401Healthcheck: t.procedure
    .input(
      type({
        'marker?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'maxitems?': 'string',
        'MaxItems?': 'string',
        'Marker?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401Healthcheck: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20130401Hostedzone: t.procedure
    .input(
      type({
        'marker?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'maxitems?': 'string',
        'delegationsetid?': type('string').narrow(
          (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
        ),
        'MaxItems?': 'string',
        'Marker?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401Hostedzone: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post20130401Keysigningkey: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20130401Queryloggingconfig: t.procedure
    .input(
      type({
        'hostedzoneid?': type('string').narrow(
          (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
        ),
        'nexttoken?': type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
        'maxresults?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401Queryloggingconfig: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20130401Delegationset: t.procedure
    .input(
      type({
        'marker?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'maxitems?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401Delegationset: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post20130401Trafficpolicy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post20130401Trafficpolicyinstance: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post20130401TrafficpolicyId: t.procedure
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401HostedzoneIdAuthorizevpcassociation: t.procedure
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
        ),
        'nexttoken?': type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
        'maxresults?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401HostedzoneIdAuthorizevpcassociation: t.procedure
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401KeysigningkeyHostedZoneIdNameDeactivate: t.procedure
    .input(
      type({
        HostedZoneId: type('string').narrow(
          (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
        ),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401HealthcheckHealthCheckId: t.procedure
    .input(
      type({
        HealthCheckId: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401HealthcheckHealthCheckId: t.procedure
    .input(
      type({
        HealthCheckId: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20130401HealthcheckHealthCheckId: t.procedure
    .input(
      type({
        HealthCheckId: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401HostedzoneId: t.procedure
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401HostedzoneId: t.procedure
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20130401HostedzoneId: t.procedure
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20130401KeysigningkeyHostedZoneIdName: t.procedure
    .input(
      type({
        HostedZoneId: type('string').narrow(
          (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
        ),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401QueryloggingconfigId: t.procedure
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20130401QueryloggingconfigId: t.procedure
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401DelegationsetId: t.procedure
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20130401DelegationsetId: t.procedure
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401TrafficpolicyIdVersion: t.procedure
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        Version: 'number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401TrafficpolicyIdVersion: t.procedure
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        Version: 'number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20130401TrafficpolicyIdVersion: t.procedure
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        Version: 'number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401TrafficpolicyinstanceId: t.procedure
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401TrafficpolicyinstanceId: t.procedure
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20130401TrafficpolicyinstanceId: t.procedure
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401HostedzoneIdDeauthorizevpcassociation: t.procedure
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401HostedzoneIdDisableDnssec: t.procedure
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401HostedzoneIdDisassociatevpc: t.procedure
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401HostedzoneIdEnableDnssec: t.procedure
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401AccountlimitType: t.procedure
    .input(
      type({
        Type: "'MAX_HEALTH_CHECKS_BY_OWNER' | 'MAX_HOSTED_ZONES_BY_OWNER' | 'MAX_TRAFFIC_POLICY_INSTANCES_BY_OWNER' | 'MAX_REUSABLE_DELEGATION_SETS_BY_OWNER' | 'MAX_TRAFFIC_POLICIES_BY_OWNER'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401ChangeId: t.procedure
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 6500 || ctx.mustBe('at most 6500 characters')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Checkeripranges: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20130401HostedzoneIdDnssec: t.procedure
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Geolocation: t.procedure
    .input(
      type({
        'continentcode?': type('string').narrow(
          (data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'),
        ),
        'countrycode?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters')),
        'subdivisioncode?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Healthcheckcount: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20130401HealthcheckHealthCheckIdLastfailurereason: t.procedure
    .input(
      type({
        HealthCheckId: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401HealthcheckHealthCheckIdStatus: t.procedure
    .input(
      type({
        HealthCheckId: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Hostedzonecount: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20130401HostedzonelimitIdType: t.procedure
    .input(
      type({
        Type: "'MAX_RRSETS_BY_ZONE' | 'MAX_VPCS_ASSOCIATED_BY_ZONE'",
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401ReusabledelegationsetlimitIdType: t.procedure
    .input(
      type({
        Type: "'MAX_ZONES_BY_REUSABLE_DELEGATION_SET'",
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Trafficpolicyinstancecount: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20130401CidrcollectionCidrCollectionIdCidrblocks: t.procedure
    .input(
      type({
        CidrCollectionId: type('string').and(/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/),
        'location?': type('string')
          .and(/[0-9A-Za-z_\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters')),
        'nexttoken?': type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
        'maxresults?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Geolocations: t.procedure
    .input(
      type({
        'startcontinentcode?': type('string').narrow(
          (data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'),
        ),
        'startcountrycode?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters')),
        'startsubdivisioncode?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters')),
        'maxitems?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Hostedzonesbyname: t.procedure
    .input(
      type({
        'dnsname?': type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
        'hostedzoneid?': type('string').narrow(
          (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
        ),
        'maxitems?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401HostedzonesbyvpcVpcidVpcregion: t.procedure
    .input(
      type({
        vpcid: type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('(Private hosted zones only) The ID of an Amazon VPC. '),
        vpcregion: type.enumerated(
          'us-east-1',
          'us-east-2',
          'us-west-1',
          'us-west-2',
          'eu-west-1',
          'eu-west-2',
          'eu-west-3',
          'eu-central-1',
          'eu-central-2',
          'ap-east-1',
          'me-south-1',
          'us-gov-west-1',
          'us-gov-east-1',
          'us-iso-east-1',
          'us-iso-west-1',
          'us-isob-east-1',
          'me-central-1',
          'ap-southeast-1',
          'ap-southeast-2',
          'ap-southeast-3',
          'ap-south-1',
          'ap-south-2',
          'ap-northeast-1',
          'ap-northeast-2',
          'ap-northeast-3',
          'eu-north-1',
          'sa-east-1',
          'ca-central-1',
          'cn-north-1',
          'af-south-1',
          'eu-south-1',
          'eu-south-2',
          'ap-southeast-4',
          'il-central-1',
        ),
        'maxitems?': 'string',
        'nexttoken?': type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401HostedzoneIdRrset: t.procedure
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
        ),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
        'type?':
          "'SOA' | 'A' | 'TXT' | 'NS' | 'CNAME' | 'MX' | 'NAPTR' | 'PTR' | 'SRV' | 'SPF' | 'AAAA' | 'CAA' | 'DS'",
        'identifier?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'maxitems?': 'string',
        'MaxItems?': 'string',
        'StartRecordName?': 'string',
        'StartRecordType?': 'string',
        'StartRecordIdentifier?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401TagsResourceType: t.procedure
    .input(type({ ResourceType: "'healthcheck' | 'hostedzone'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Trafficpolicies: t.procedure
    .input(
      type({
        'trafficpolicyid?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        'maxitems?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Trafficpolicyinstances: t.procedure
    .input(
      type({
        'hostedzoneid?': type('string').narrow(
          (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
        ),
        'trafficpolicyinstancename?': type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
        'trafficpolicyinstancetype?':
          "'SOA' | 'A' | 'TXT' | 'NS' | 'CNAME' | 'MX' | 'NAPTR' | 'PTR' | 'SRV' | 'SPF' | 'AAAA' | 'CAA' | 'DS'",
        'maxitems?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401TrafficpolicyinstancesHostedzoneId: t.procedure
    .input(
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
        ),
        'trafficpolicyinstancename?': type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
        'trafficpolicyinstancetype?':
          "'SOA' | 'A' | 'TXT' | 'NS' | 'CNAME' | 'MX' | 'NAPTR' | 'PTR' | 'SRV' | 'SPF' | 'AAAA' | 'CAA' | 'DS'",
        'maxitems?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401TrafficpolicyinstancesTrafficpolicyIdVersion: t.procedure
    .input(
      type({
        id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        version: 'number.integer >= 1 & number.integer <= 1000',
        'hostedzoneid?': type('string').narrow(
          (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
        ),
        'trafficpolicyinstancename?': type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
        'trafficpolicyinstancetype?':
          "'SOA' | 'A' | 'TXT' | 'NS' | 'CNAME' | 'MX' | 'NAPTR' | 'PTR' | 'SRV' | 'SPF' | 'AAAA' | 'CAA' | 'DS'",
        'maxitems?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401TrafficpoliciesIdVersions: t.procedure
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        'trafficpolicyversion?': type('string').narrow(
          (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
        ),
        'maxitems?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401TestdnsanswerHostedzoneidRecordnameRecordtype: t.procedure
    .input(
      type({
        hostedzoneid: type('string').narrow(
          (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
        ),
        recordname: type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
        recordtype:
          "'SOA' | 'A' | 'TXT' | 'NS' | 'CNAME' | 'MX' | 'NAPTR' | 'PTR' | 'SRV' | 'SPF' | 'AAAA' | 'CAA' | 'DS'",
        'resolverip?': type('string')
          .and(
            /(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)/,
          )
          .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters')),
        'edns0clientsubnetip?': type('string')
          .and(
            /(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)/,
          )
          .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters')),
        'edns0clientsubnetmask?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
