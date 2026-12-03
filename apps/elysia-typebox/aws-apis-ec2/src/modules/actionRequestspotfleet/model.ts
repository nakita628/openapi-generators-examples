import { t, type UnwrapSchema } from 'elysia'
import {
  AllocationStrategySchema,
  BooleanSchema,
  DateTimeSchema,
  DoubleSchema,
  ExcessCapacityTerminationPolicySchema,
  FleetTypeSchema,
  InstanceInterruptionBehaviorSchema,
  IntegerSchema,
  LaunchSpecsListSchema,
  LaunchTemplateConfigListSchema,
  LoadBalancersConfigSchema,
  OnDemandAllocationStrategySchema,
  SpotMaintenanceStrategiesSchema,
  StringSchema,
  TagSpecificationListSchema,
  TargetCapacityUnitTypeSchema,
} from '../../components/schemas'

export const ActionRequestspotfleetModel = {
  GET_RequestSpotFleetQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    SpotFleetRequestConfig: t.ObjectString(
      {
        AllocationStrategy: t.Optional(t.Intersect([AllocationStrategySchema, t.Unknown()])),
        OnDemandAllocationStrategy: t.Optional(
          t.Intersect([OnDemandAllocationStrategySchema, t.Unknown()]),
        ),
        SpotMaintenanceStrategies: t.Optional(
          t.Intersect([SpotMaintenanceStrategiesSchema, t.Unknown()]),
        ),
        ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        ExcessCapacityTerminationPolicy: t.Optional(
          t.Intersect([ExcessCapacityTerminationPolicySchema, t.Unknown()]),
        ),
        FulfilledCapacity: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
        OnDemandFulfilledCapacity: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
        IamFleetRole: t.Intersect([StringSchema, t.Unknown()]),
        LaunchSpecifications: t.Optional(t.Intersect([LaunchSpecsListSchema, t.Unknown()])),
        LaunchTemplateConfigs: t.Optional(
          t.Intersect([LaunchTemplateConfigListSchema, t.Unknown()]),
        ),
        SpotPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        TargetCapacity: t.Intersect([IntegerSchema, t.Unknown()]),
        OnDemandTargetCapacity: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
        OnDemandMaxTotalPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        SpotMaxTotalPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        TerminateInstancesWithExpiration: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        Type: t.Optional(t.Intersect([FleetTypeSchema, t.Unknown()])),
        ValidFrom: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
        ValidUntil: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
        ReplaceUnhealthyInstances: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        InstanceInterruptionBehavior: t.Optional(
          t.Intersect([InstanceInterruptionBehaviorSchema, t.Unknown()]),
        ),
        LoadBalancersConfig: t.Optional(t.Intersect([LoadBalancersConfigSchema, t.Unknown()])),
        InstancePoolsToUseCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
        Context: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        TargetCapacityUnitType: t.Optional(
          t.Intersect([TargetCapacityUnitTypeSchema, t.Unknown()]),
        ),
        TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
      },
      { description: 'Describes the configuration of a Spot Fleet request.' },
    ),
    Action: t.Literal('RequestSpotFleet'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_RequestSpotFleetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RequestSpotFleetQuery: t.Object({
    Action: t.Literal('RequestSpotFleet'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_RequestSpotFleetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRequestspotfleetModel = {
  [k in keyof typeof ActionRequestspotfleetModel]: UnwrapSchema<
    (typeof ActionRequestspotfleetModel)[k]
  >
}
