import { t, type UnwrapSchema } from 'elysia'
import { GrpcCodeSchema, HttpCodeSchema, TagSchema } from '../../components/schemas'

export const ActionCreatetargetgroupModel = {
  GET_CreateTargetGroupQuery: t.Object({
    Name: t.String(),
    Protocol: t.Optional(
      t.UnionEnum(['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP', 'GENEVE'], {
        default: undefined,
      }),
    ),
    ProtocolVersion: t.Optional(t.String()),
    Port: t.Optional(t.Integer({ minimum: 1, maximum: 65535 })),
    VpcId: t.Optional(t.String()),
    HealthCheckProtocol: t.Optional(
      t.UnionEnum(['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP', 'GENEVE'], {
        default: undefined,
      }),
    ),
    HealthCheckPort: t.Optional(t.String()),
    HealthCheckEnabled: t.Optional(t.Boolean()),
    HealthCheckPath: t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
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
    TargetType: t.Optional(
      t.UnionEnum(['instance', 'ip', 'lambda', 'alb'], { default: undefined }),
    ),
    Tags: t.Optional(t.Array(TagSchema, { minItems: 1 })),
    IpAddressType: t.Optional(t.UnionEnum(['ipv4', 'ipv6'], { default: undefined })),
    Action: t.Literal('CreateTargetGroup'),
    Version: t.Literal('2015-12-01'),
  }),
  GET_CreateTargetGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateTargetGroupQuery: t.Object({
    Action: t.Literal('CreateTargetGroup'),
    Version: t.Literal('2015-12-01'),
  }),
  POST_CreateTargetGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatetargetgroupModel = {
  [k in keyof typeof ActionCreatetargetgroupModel]: UnwrapSchema<
    (typeof ActionCreatetargetgroupModel)[k]
  >
}
