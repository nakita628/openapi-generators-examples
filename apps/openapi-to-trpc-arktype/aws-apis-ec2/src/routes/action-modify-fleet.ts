import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DefaultTargetCapacityTypeSchema,
  FleetLaunchTemplateConfigRequestSchema,
  IntegerSchema,
  TargetCapacityUnitTypeSchema,
} from '../components'

const t = initTRPC.create()

export const ActionModifyFleetRouter = t.router({
  getActionModifyFleet: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'ExcessCapacityTerminationPolicy?': "'no-termination' | 'termination'",
        'LaunchTemplateConfig?': type(
          type(type(FleetLaunchTemplateConfigRequestSchema).and('unknown')).array(),
        ).and(type('0 <= unknown[] <= 50')),
        FleetId: 'string',
        'TargetCapacitySpecification?': type({
          TotalTargetCapacity: type(IntegerSchema).and(
            type('unknown').describe(
              'The number of units to request, filled using <code>DefaultTargetCapacityType</code>.',
            ),
          ),
          'OnDemandTargetCapacity?': type(IntegerSchema).and(
            type('unknown').describe('The number of On-Demand units to request.'),
          ),
          'SpotTargetCapacity?': type(IntegerSchema).and(
            type('unknown').describe('The number of Spot units to request.'),
          ),
          'DefaultTargetCapacityType?': type(DefaultTargetCapacityTypeSchema).and(
            type('unknown').describe(
              'The default <code>TotalTargetCapacity</code>, which is either <code>Spot</code> or <code>On-Demand</code>.',
            ),
          ),
          'TargetCapacityUnitType?': type(TargetCapacityUnitTypeSchema).and(
            type('unknown').describe(
              '<p>The unit for the target capacity. <code>TargetCapacityUnitType</code> can only be specified when <code>InstanceRequirements</code> is specified.</p> <p>Default: <code>units</code> (translates to number of instances)</p>',
            ),
          ),
        }).describe(
          '<p>The number of units to request. You can choose to set the target capacity as the number of instances. Or you can set the target capacity to a performance characteristic that is important to your application workload, such as vCPUs, memory, or I/O. If the request type is <code>maintain</code>, you can specify a target capacity of 0 and add capacity later.</p> <p>You can use the On-Demand Instance <code>MaxTotalPrice</code> parameter, the Spot Instance <code>MaxTotalPrice</code> parameter, or both parameters to ensure that your fleet cost does not exceed your budget. If you set a maximum price per hour for the On-Demand Instances and Spot Instances in your request, EC2 Fleet will launch instances until it reaches the maximum amount that you\'re willing to pay. When the maximum amount you\'re willing to pay is reached, the fleet stops launching instances even if it hasn’t met the target capacity. The <code>MaxTotalPrice</code> parameters are located in <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_OnDemandOptionsRequest">OnDemandOptionsRequest</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_SpotOptionsRequest">SpotOptionsRequest</a>.</p>',
        ),
        'Context?': 'string',
        Action: "'ModifyFleet'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyFleet: t.procedure
    .input(type({ Action: "'ModifyFleet'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
