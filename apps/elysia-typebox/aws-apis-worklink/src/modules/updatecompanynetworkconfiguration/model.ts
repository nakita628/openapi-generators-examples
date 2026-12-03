import { t, type UnwrapSchema } from 'elysia'
import { SecurityGroupIdSchema, SubnetIdSchema } from '../../components/schemas'

export const UpdatecompanynetworkconfigurationModel = {
  UpdateCompanyNetworkConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateCompanyNetworkConfigurationBody: t.Object({
    FleetArn: t.String({ minLength: 20, maxLength: 2048, description: 'The ARN of the fleet.' }),
    VpcId: t.String({
      pattern: '^vpc-([0-9a-f]{8}|[0-9a-f]{17})$',
      description: 'The VPC with connectivity to associated websites.',
    }),
    SubnetIds: t.Array(SubnetIdSchema, {
      description:
        'The subnets used for X-ENI connections from Amazon WorkLink rendering containers.',
    }),
    SecurityGroupIds: t.Array(SecurityGroupIdSchema, {
      maxItems: 5,
      description: 'The security groups associated with access to the provided subnets.',
    }),
  }),
} as const

export type UpdatecompanynetworkconfigurationModel = {
  [k in keyof typeof UpdatecompanynetworkconfigurationModel]: UnwrapSchema<
    (typeof UpdatecompanynetworkconfigurationModel)[k]
  >
}
