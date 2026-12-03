import { t, type UnwrapSchema } from 'elysia'
import { StringSchema, TagSpecificationSchema } from '../../components/schemas'

export const ActionProvisionbyoipcidrModel = {
  GET_ProvisionByoipCidrQuery: t.Object({
    Cidr: t.String(),
    CidrAuthorizationContext: t.Optional(
      t.ObjectString(
        {
          Message: t.Intersect([StringSchema, t.Unknown()]),
          Signature: t.Intersect([StringSchema, t.Unknown()]),
        },
        {
          description:
            'Provides authorization for Amazon to bring a specific IP address range to a specific Amazon Web Services account using bring your own IP addresses (BYOIP). For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-byoip.html#prepare-for-byoip">Configuring your BYOIP address range</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
        },
      ),
    ),
    PubliclyAdvertisable: t.Optional(t.Boolean()),
    Description: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    PoolTagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    MultiRegion: t.Optional(t.Boolean()),
    Action: t.Literal('ProvisionByoipCidr'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ProvisionByoipCidrHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ProvisionByoipCidrQuery: t.Object({
    Action: t.Literal('ProvisionByoipCidr'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ProvisionByoipCidrHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionProvisionbyoipcidrModel = {
  [k in keyof typeof ActionProvisionbyoipcidrModel]: UnwrapSchema<
    (typeof ActionProvisionbyoipcidrModel)[k]
  >
}
