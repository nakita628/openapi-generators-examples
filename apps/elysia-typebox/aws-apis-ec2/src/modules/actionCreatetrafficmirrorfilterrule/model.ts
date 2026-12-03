import { t, type UnwrapSchema } from 'elysia'
import { IntegerSchema } from '../../components/schemas'

export const ActionCreatetrafficmirrorfilterruleModel = {
  GET_CreateTrafficMirrorFilterRuleQuery: t.Object({
    TrafficMirrorFilterId: t.String(),
    TrafficDirection: t.UnionEnum(['ingress', 'egress'], { default: undefined }),
    RuleNumber: t.Integer({ maximum: 9007199254740991 }),
    RuleAction: t.UnionEnum(['accept', 'reject'], { default: undefined }),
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
    DestinationCidrBlock: t.String(),
    SourceCidrBlock: t.String(),
    Description: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    ClientToken: t.Optional(t.String()),
    Action: t.Literal('CreateTrafficMirrorFilterRule'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateTrafficMirrorFilterRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateTrafficMirrorFilterRuleQuery: t.Object({
    Action: t.Literal('CreateTrafficMirrorFilterRule'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateTrafficMirrorFilterRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatetrafficmirrorfilterruleModel = {
  [k in keyof typeof ActionCreatetrafficmirrorfilterruleModel]: UnwrapSchema<
    (typeof ActionCreatetrafficmirrorfilterruleModel)[k]
  >
}
