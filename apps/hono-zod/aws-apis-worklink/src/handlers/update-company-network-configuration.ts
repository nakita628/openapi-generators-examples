import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SubnetIdSchema, SecurityGroupIdSchema } from '../components'

export const updateCompanyNetworkConfigurationHandler = new Hono().post(
  '/updateCompanyNetworkConfiguration',
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  sValidator(
    'json',
    z.object({
      FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
      VpcId: z
        .string()
        .regex(/^vpc-([0-9a-f]{8}|[0-9a-f]{17})$/)
        .meta({ description: 'The VPC with connectivity to associated websites.' }),
      SubnetIds: z
        .array(SubnetIdSchema)
        .meta({
          description:
            'The subnets used for X-ENI connections from Amazon WorkLink rendering containers.',
        }),
      SecurityGroupIds: z
        .array(SecurityGroupIdSchema)
        .max(5)
        .meta({
          description: 'The security groups associated with access to the provided subnets.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
