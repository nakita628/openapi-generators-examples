import { t, type UnwrapSchema } from 'elysia'
import {
  CustomizedMetricSpecificationSchema,
  DisableScaleInSchema,
  MetricScaleSchema,
  PredefinedMetricSpecificationSchema,
  PredictiveScalingMaxCapacityBreachBehaviorSchema,
  PredictiveScalingMaxCapacityBufferSchema,
  PredictiveScalingMetricSpecificationsSchema,
  PredictiveScalingModeSchema,
  PredictiveScalingSchedulingBufferTimeSchema,
  StepAdjustmentSchema,
} from '../../components/schemas'

export const ActionPutscalingpolicyModel = {
  GET_PutScalingPolicyQuery: t.Object({
    AutoScalingGroupName: t.String({ minLength: 1, maxLength: 255 }),
    PolicyName: t.String({ minLength: 1, maxLength: 255 }),
    PolicyType: t.Optional(t.String({ minLength: 1, maxLength: 64 })),
    AdjustmentType: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    MinAdjustmentStep: t.Optional(t.Integer({ maximum: 9007199254740991, deprecated: true })),
    MinAdjustmentMagnitude: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ScalingAdjustment: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Cooldown: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    MetricAggregationType: t.Optional(t.String({ minLength: 1, maxLength: 32 })),
    StepAdjustments: t.Optional(t.Array(StepAdjustmentSchema)),
    EstimatedInstanceWarmup: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    TargetTrackingConfiguration: t.Optional(
      t.ObjectString(
        {
          PredefinedMetricSpecification: t.Optional(
            t.Intersect([PredefinedMetricSpecificationSchema, t.Unknown()]),
          ),
          CustomizedMetricSpecification: t.Optional(
            t.Intersect([CustomizedMetricSpecificationSchema, t.Unknown()]),
          ),
          TargetValue: t.Intersect([MetricScaleSchema, t.Unknown()]),
          DisableScaleIn: t.Optional(t.Intersect([DisableScaleInSchema, t.Unknown()])),
        },
        {
          description:
            'Represents a target tracking scaling policy configuration to use with Amazon EC2 Auto Scaling.',
        },
      ),
    ),
    Enabled: t.Optional(t.Boolean()),
    PredictiveScalingConfiguration: t.Optional(
      t.ObjectString(
        {
          MetricSpecifications: t.Intersect([
            PredictiveScalingMetricSpecificationsSchema,
            t.Unknown(),
          ]),
          Mode: t.Optional(t.Intersect([PredictiveScalingModeSchema, t.Unknown()])),
          SchedulingBufferTime: t.Optional(
            t.Intersect([PredictiveScalingSchedulingBufferTimeSchema, t.Unknown()]),
          ),
          MaxCapacityBreachBehavior: t.Optional(
            t.Intersect([PredictiveScalingMaxCapacityBreachBehaviorSchema, t.Unknown()]),
          ),
          MaxCapacityBuffer: t.Optional(
            t.Intersect([PredictiveScalingMaxCapacityBufferSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'Represents a predictive scaling policy configuration to use with Amazon EC2 Auto Scaling.',
        },
      ),
    ),
    Action: t.Literal('PutScalingPolicy'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_PutScalingPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_PutScalingPolicyQuery: t.Object({
    Action: t.Literal('PutScalingPolicy'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_PutScalingPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionPutscalingpolicyModel = {
  [k in keyof typeof ActionPutscalingpolicyModel]: UnwrapSchema<
    (typeof ActionPutscalingpolicyModel)[k]
  >
}
