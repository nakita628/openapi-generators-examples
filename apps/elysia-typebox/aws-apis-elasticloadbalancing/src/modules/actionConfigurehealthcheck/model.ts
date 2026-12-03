import { t, type UnwrapSchema } from 'elysia'
import {
  HealthCheckIntervalSchema,
  HealthCheckTargetSchema,
  HealthCheckTimeoutSchema,
  HealthyThresholdSchema,
  UnhealthyThresholdSchema,
} from '../../components/schemas'

export const ActionConfigurehealthcheckModel = {
  GET_ConfigureHealthCheckQuery: t.Object({
    LoadBalancerName: t.String(),
    HealthCheck: t.ObjectString(
      {
        Target: t.Intersect([HealthCheckTargetSchema, t.Unknown()]),
        Interval: t.Intersect([HealthCheckIntervalSchema, t.Unknown()]),
        Timeout: t.Intersect([HealthCheckTimeoutSchema, t.Unknown()]),
        UnhealthyThreshold: t.Intersect([UnhealthyThresholdSchema, t.Unknown()]),
        HealthyThreshold: t.Intersect([HealthyThresholdSchema, t.Unknown()]),
      },
      { description: 'Information about a health check.' },
    ),
    Action: t.Literal('ConfigureHealthCheck'),
    Version: t.Literal('2012-06-01'),
  }),
  GET_ConfigureHealthCheckHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ConfigureHealthCheckQuery: t.Object({
    Action: t.Literal('ConfigureHealthCheck'),
    Version: t.Literal('2012-06-01'),
  }),
  POST_ConfigureHealthCheckHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionConfigurehealthcheckModel = {
  [k in keyof typeof ActionConfigurehealthcheckModel]: UnwrapSchema<
    (typeof ActionConfigurehealthcheckModel)[k]
  >
}
