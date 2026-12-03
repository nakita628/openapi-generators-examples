import { t, type UnwrapSchema } from 'elysia'
import { IntegerSchema } from '../../components/schemas'

export const ActionModifytrafficmirrorfilterruleModel = {
  GET_ModifyTrafficMirrorFilterRuleQuery: t.Object({
    TrafficMirrorFilterRuleId: t.String(),
    TrafficDirection: t.Optional(t.UnionEnum(['ingress', 'egress'], { default: undefined })),
    RuleNumber: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    RuleAction: t.Optional(t.UnionEnum(['accept', 'reject'], { default: undefined })),
    DestinationPortRange: t.Optional(
      t.ObjectString(
        {
          FromPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          ToPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
        },
        { description: 'Information about the Traffic Mirror filter rule port range.' },
      ),
    ),
    SourcePortRange: t.Optional(
      t.ObjectString(
        {
          FromPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          ToPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
        },
        { description: 'Information about the Traffic Mirror filter rule port range.' },
      ),
    ),
    Protocol: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    DestinationCidrBlock: t.Optional(t.String()),
    SourceCidrBlock: t.Optional(t.String()),
    Description: t.Optional(t.String()),
    RemoveField: t.Optional(
      t.Array(
        t.UnionEnum(['destination-port-range', 'source-port-range', 'protocol', 'description'], {
          default: undefined,
        }),
      ),
    ),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('ModifyTrafficMirrorFilterRule'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyTrafficMirrorFilterRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyTrafficMirrorFilterRuleQuery: t.Object({
    Action: t.Literal('ModifyTrafficMirrorFilterRule'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyTrafficMirrorFilterRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifytrafficmirrorfilterruleModel = {
  [k in keyof typeof ActionModifytrafficmirrorfilterruleModel]: UnwrapSchema<
    (typeof ActionModifytrafficmirrorfilterruleModel)[k]
  >
}
