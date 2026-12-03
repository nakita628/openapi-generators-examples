import { t, type UnwrapSchema } from 'elysia'
import { BooleanSchema } from '../../components/schemas'

export const ActionModifyvpcpeeringconnectionoptionsModel = {
  GET_ModifyVpcPeeringConnectionOptionsQuery: t.Object({
    AccepterPeeringConnectionOptions: t.Optional(
      t.ObjectString(
        {
          AllowDnsResolutionFromRemoteVpc: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          AllowEgressFromLocalClassicLinkToRemoteVpc: t.Optional(
            t.Intersect([BooleanSchema, t.Unknown()]),
          ),
          AllowEgressFromLocalVpcToRemoteClassicLink: t.Optional(
            t.Intersect([BooleanSchema, t.Unknown()]),
          ),
        },
        {
          description:
            '<note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note> <p>The VPC peering connection options.</p>',
        },
      ),
    ),
    DryRun: t.Optional(t.Boolean()),
    RequesterPeeringConnectionOptions: t.Optional(
      t.ObjectString(
        {
          AllowDnsResolutionFromRemoteVpc: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          AllowEgressFromLocalClassicLinkToRemoteVpc: t.Optional(
            t.Intersect([BooleanSchema, t.Unknown()]),
          ),
          AllowEgressFromLocalVpcToRemoteClassicLink: t.Optional(
            t.Intersect([BooleanSchema, t.Unknown()]),
          ),
        },
        {
          description:
            '<note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note> <p>The VPC peering connection options.</p>',
        },
      ),
    ),
    VpcPeeringConnectionId: t.String(),
    Action: t.Literal('ModifyVpcPeeringConnectionOptions'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyVpcPeeringConnectionOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyVpcPeeringConnectionOptionsQuery: t.Object({
    Action: t.Literal('ModifyVpcPeeringConnectionOptions'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyVpcPeeringConnectionOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyvpcpeeringconnectionoptionsModel = {
  [k in keyof typeof ActionModifyvpcpeeringconnectionoptionsModel]: UnwrapSchema<
    (typeof ActionModifyvpcpeeringconnectionoptionsModel)[k]
  >
}
