import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateCapacityReservationRouter = t.router({
  getActionCreateCapacityReservation: t.procedure
    .input(
      type({
        'ClientToken?': 'string',
        InstanceType: 'string',
        InstancePlatform: type.enumerated(
          'Linux/UNIX',
          'Red Hat Enterprise Linux',
          'SUSE Linux',
          'Windows',
          'Windows with SQL Server',
          'Windows with SQL Server Enterprise',
          'Windows with SQL Server Standard',
          'Windows with SQL Server Web',
          'Linux with SQL Server Standard',
          'Linux with SQL Server Web',
          'Linux with SQL Server Enterprise',
          'RHEL with SQL Server Standard',
          'RHEL with SQL Server Enterprise',
          'RHEL with SQL Server Web',
          'RHEL with HA',
          'RHEL with HA and SQL Server Standard',
          'RHEL with HA and SQL Server Enterprise',
        ),
        'AvailabilityZone?': 'string',
        'AvailabilityZoneId?': 'string',
        'Tenancy?': "'default' | 'dedicated'",
        InstanceCount: 'number.integer',
        'EbsOptimized?': 'boolean',
        'EphemeralStorage?': 'boolean',
        'EndDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'EndDateType?': "'unlimited' | 'limited'",
        'InstanceMatchCriteria?': "'open' | 'targeted'",
        'TagSpecifications?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        'OutpostArn?': type('string').and(
          /^arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/op-[a-f0-9]{17}$/,
        ),
        'PlacementGroupArn?': type('string').and(
          /^arn:aws([a-z-]+)?:ec2:[a-z\d-]+:\d{12}:placement-group\/([^\s].+[^\s]){1,255}$/,
        ),
        Action: "'CreateCapacityReservation'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateCapacityReservation: t.procedure
    .input(type({ Action: "'CreateCapacityReservation'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
