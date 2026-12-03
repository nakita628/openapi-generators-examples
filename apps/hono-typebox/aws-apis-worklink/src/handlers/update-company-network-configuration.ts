import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SubnetIdSchema, SecurityGroupIdSchema } from '../components'

export const updateCompanyNetworkConfigurationHandler = new Hono().post(
  '/updateCompanyNetworkConfiguration',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      FleetArn: Type.String({
        minLength: 20,
        maxLength: 2048,
        description: 'The ARN of the fleet.',
      }),
      VpcId: Type.String({
        pattern: '^vpc-([0-9a-f]{8}|[0-9a-f]{17})$',
        description: 'The VPC with connectivity to associated websites.',
      }),
      SubnetIds: Type.Array(SubnetIdSchema, {
        description:
          'The subnets used for X-ENI connections from Amazon WorkLink rendering containers.',
      }),
      SecurityGroupIds: Type.Array(SecurityGroupIdSchema, {
        maxItems: 5,
        description: 'The security groups associated with access to the provided subnets.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
