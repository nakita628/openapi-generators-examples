import { t, type UnwrapSchema } from 'elysia'
import {
  BooleanSchema,
  CapacityReservationOptionsRequestSchema,
  DefaultTargetCapacityTypeSchema,
  FleetLaunchTemplateConfigRequestSchema,
  FleetOnDemandAllocationStrategySchema,
  FleetSpotMaintenanceStrategiesRequestSchema,
  IntegerSchema,
  SpotAllocationStrategySchema,
  SpotInstanceInterruptionBehaviorSchema,
  StringSchema,
  TagSpecificationSchema,
  TargetCapacityUnitTypeSchema,
} from '../../components/schemas'

export const ActionCreatefleetModel = {
  GET_CreateFleetQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    ClientToken: t.Optional(t.String()),
    SpotOptions: t.Optional(
      t.ObjectString(
        {
          AllocationStrategy: t.Optional(t.Intersect([SpotAllocationStrategySchema, t.Unknown()])),
          MaintenanceStrategies: t.Optional(
            t.Intersect([FleetSpotMaintenanceStrategiesRequestSchema, t.Unknown()]),
          ),
          InstanceInterruptionBehavior: t.Optional(
            t.Intersect([SpotInstanceInterruptionBehaviorSchema, t.Unknown()]),
          ),
          InstancePoolsToUseCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          SingleInstanceType: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          SingleAvailabilityZone: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          MinTargetCapacity: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          MaxTotalPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        { description: 'Describes the configuration of Spot Instances in an EC2 Fleet request.' },
      ),
    ),
    OnDemandOptions: t.Optional(
      t.ObjectString(
        {
          AllocationStrategy: t.Optional(
            t.Intersect([FleetOnDemandAllocationStrategySchema, t.Unknown()]),
          ),
          CapacityReservationOptions: t.Optional(
            t.Intersect([CapacityReservationOptionsRequestSchema, t.Unknown()]),
          ),
          SingleInstanceType: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          SingleAvailabilityZone: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          MinTargetCapacity: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          MaxTotalPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        { description: 'Describes the configuration of On-Demand Instances in an EC2 Fleet.' },
      ),
    ),
    ExcessCapacityTerminationPolicy: t.Optional(
      t.UnionEnum(['no-termination', 'termination'], { default: undefined }),
    ),
    LaunchTemplateConfigs: t.Array(
      t.Intersect([FleetLaunchTemplateConfigRequestSchema, t.Unknown()]),
      { minItems: 0, maxItems: 50 },
    ),
    TargetCapacitySpecification: t.ObjectString(
      {
        TotalTargetCapacity: t.Intersect([IntegerSchema, t.Unknown()]),
        OnDemandTargetCapacity: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
        SpotTargetCapacity: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
        DefaultTargetCapacityType: t.Optional(
          t.Intersect([DefaultTargetCapacityTypeSchema, t.Unknown()]),
        ),
        TargetCapacityUnitType: t.Optional(
          t.Intersect([TargetCapacityUnitTypeSchema, t.Unknown()]),
        ),
      },
      {
        description:
          '<p>The number of units to request. You can choose to set the target capacity as the number of instances. Or you can set the target capacity to a performance characteristic that is important to your application workload, such as vCPUs, memory, or I/O. If the request type is <code>maintain</code>, you can specify a target capacity of 0 and add capacity later.</p> <p>You can use the On-Demand Instance <code>MaxTotalPrice</code> parameter, the Spot Instance <code>MaxTotalPrice</code> parameter, or both parameters to ensure that your fleet cost does not exceed your budget. If you set a maximum price per hour for the On-Demand Instances and Spot Instances in your request, EC2 Fleet will launch instances until it reaches the maximum amount that you\'re willing to pay. When the maximum amount you\'re willing to pay is reached, the fleet stops launching instances even if it hasn’t met the target capacity. The <code>MaxTotalPrice</code> parameters are located in <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_OnDemandOptionsRequest">OnDemandOptionsRequest</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_SpotOptionsRequest">SpotOptionsRequest</a>.</p>',
      },
    ),
    TerminateInstancesWithExpiration: t.Optional(t.Boolean()),
    Type: t.Optional(t.UnionEnum(['request', 'maintain', 'instant'], { default: undefined })),
    ValidFrom: t.Optional(t.Date()),
    ValidUntil: t.Optional(t.Date()),
    ReplaceUnhealthyInstances: t.Optional(t.Boolean()),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    Context: t.Optional(t.String()),
    Action: t.Literal('CreateFleet'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateFleetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateFleetQuery: t.Object({
    Action: t.Literal('CreateFleet'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateFleetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatefleetModel = {
  [k in keyof typeof ActionCreatefleetModel]: UnwrapSchema<(typeof ActionCreatefleetModel)[k]>
}
