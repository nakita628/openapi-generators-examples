import { t, type UnwrapSchema } from 'elysia'
import { GrpcCodeSchema, HttpCodeSchema } from '../../components/schemas'

export const ActionModifytargetgroupModel = {
  GET_ModifyTargetGroupQuery: t.Object({
    TargetGroupArn: t.String(),
    HealthCheckProtocol: t.Optional(
      t.UnionEnum(['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP', 'GENEVE'], {
        default: undefined,
      }),
    ),
    HealthCheckPort: t.Optional(t.String()),
    HealthCheckPath: t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    HealthCheckEnabled: t.Optional(t.Boolean()),
    HealthCheckIntervalSeconds: t.Optional(t.Integer({ minimum: 5, maximum: 300 })),
    HealthCheckTimeoutSeconds: t.Optional(t.Integer({ minimum: 2, maximum: 120 })),
    HealthyThresholdCount: t.Optional(t.Integer({ minimum: 2, maximum: 10 })),
    UnhealthyThresholdCount: t.Optional(t.Integer({ minimum: 2, maximum: 10 })),
    Matcher: t.Optional(
      t.ObjectString(
        {
          HttpCode: t.Optional(t.Intersect([HttpCodeSchema, t.Unknown()])),
          GrpcCode: t.Optional(t.Intersect([GrpcCodeSchema, t.Unknown()])),
        },
        {
          description:
            'The codes to use when checking for a successful response from a target. If the protocol version is gRPC, these are gRPC codes. Otherwise, these are HTTP codes. ',
        },
      ),
    ),
    Action: t.Literal('ModifyTargetGroup'),
    Version: t.Literal('2015-12-01'),
  }),
  GET_ModifyTargetGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyTargetGroupQuery: t.Object({
    Action: t.Literal('ModifyTargetGroup'),
    Version: t.Literal('2015-12-01'),
  }),
  POST_ModifyTargetGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifytargetgroupModel = {
  [k in keyof typeof ActionModifytargetgroupModel]: UnwrapSchema<
    (typeof ActionModifytargetgroupModel)[k]
  >
}
