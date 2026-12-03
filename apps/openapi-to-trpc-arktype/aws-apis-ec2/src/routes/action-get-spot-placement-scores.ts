import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ArchitectureTypeSetSchema,
  InstanceRequirementsRequestSchema,
  StringSchema,
  VirtualizationTypeSetSchema,
} from '../components'

const t = initTRPC.create()

export const ActionGetSpotPlacementScoresRouter = t.router({
  getActionGetSpotPlacementScores: t.procedure
    .input(
      type({
        'InstanceType?': type(type(StringSchema).array()).and(type('0 <= unknown[] <= 1000')),
        TargetCapacity: 'number.integer >= 1 & number.integer <= 2000000000',
        'TargetCapacityUnitType?': "'vcpu' | 'memory-mib' | 'units'",
        'SingleAvailabilityZone?': 'boolean',
        'RegionName?': type(type(StringSchema).array()).and(type('0 <= unknown[] <= 10')),
        'InstanceRequirementsWithMetadata?': type({
          'ArchitectureTypes?': type(ArchitectureTypeSetSchema).and(
            type('unknown').describe('The architecture type.'),
          ),
          'VirtualizationTypes?': type(VirtualizationTypeSetSchema).and(
            type('unknown').describe('The virtualization type.'),
          ),
          'InstanceRequirements?': type(InstanceRequirementsRequestSchema).and(
            type('unknown').describe(
              'The attributes for the instance types. When you specify instance attributes, Amazon EC2 will identify instance types with those attributes.',
            ),
          ),
        }).describe(
          "<p>The architecture type, virtualization type, and other attributes for the instance types. When you specify instance attributes, Amazon EC2 will identify instance types with those attributes.</p> <p>If you specify <code>InstanceRequirementsWithMetadataRequest</code>, you can't specify <code>InstanceTypes</code>.</p>",
        ),
        'DryRun?': 'boolean',
        'MaxResults?': 'number.integer >= 10 & number.integer <= 1000',
        'NextToken?': 'string',
        Action: "'GetSpotPlacementScores'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetSpotPlacementScores: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'GetSpotPlacementScores'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
