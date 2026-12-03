import { t, type UnwrapSchema } from 'elysia'
import {
  DefaultTargetCapacityTypeSchema,
  FleetLaunchTemplateConfigRequestSchema,
  IntegerSchema,
  TargetCapacityUnitTypeSchema,
} from '../../components/schemas'

export const ActionModifyfleetModel = {
  GET_ModifyFleetQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    ExcessCapacityTerminationPolicy: t.Optional(
      t.UnionEnum(['no-termination', 'termination'], { default: undefined }),
    ),
    LaunchTemplateConfig: t.Optional(
      t.Array(t.Intersect([FleetLaunchTemplateConfigRequestSchema, t.Unknown()]), {
        minItems: 0,
        maxItems: 50,
      }),
    ),
    FleetId: t.String(),
    TargetCapacitySpecification: t.Optional(
      t.ObjectString(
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
    ),
    Context: t.Optional(t.String()),
    Action: t.Literal('ModifyFleet'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyFleetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyFleetQuery: t.Object({
    Action: t.Literal('ModifyFleet'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyFleetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyfleetModel = {
  [k in keyof typeof ActionModifyfleetModel]: UnwrapSchema<(typeof ActionModifyfleetModel)[k]>
}
