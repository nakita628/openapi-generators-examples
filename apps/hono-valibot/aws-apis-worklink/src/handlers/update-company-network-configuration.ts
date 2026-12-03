import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SubnetIdSchema, SecurityGroupIdSchema } from '../components'

export const updateCompanyNetworkConfigurationHandler = new Hono().post(
  '/updateCompanyNetworkConfiguration',
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.object({
      FleetArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        v.description('The ARN of the fleet.'),
      ),
      VpcId: v.pipe(
        v.pipe(v.string(), v.regex(/^vpc-([0-9a-f]{8}|[0-9a-f]{17})$/)),
        v.description('The VPC with connectivity to associated websites.'),
      ),
      SubnetIds: v.pipe(
        v.array(SubnetIdSchema),
        v.description(
          'The subnets used for X-ENI connections from Amazon WorkLink rendering containers.',
        ),
      ),
      SecurityGroupIds: v.pipe(
        v.pipe(v.array(SecurityGroupIdSchema), v.maxLength(5)),
        v.description('The security groups associated with access to the provided subnets.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
