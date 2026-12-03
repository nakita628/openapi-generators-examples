import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AssociateSubnetCidrBlockResultSchema } from '../components'

export const actionAssociateSubnetCidrBlockHandler = new Hono()
  .get(
    '/#Action=AssociateSubnetCidrBlock',
    describeRoute({
      operationId: 'GET_AssociateSubnetCidrBlock',
      description:
        'Associates a CIDR block with your subnet. You can only associate a single IPv6 CIDR block with your subnet. An IPv6 CIDR block must have a prefix length of /64.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(AssociateSubnetCidrBlockResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        Ipv6CidrBlock: 'string',
        SubnetId: 'string',
        Action: "'AssociateSubnetCidrBlock'",
        Version: "'2016-11-15'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=AssociateSubnetCidrBlock',
    describeRoute({
      operationId: 'POST_AssociateSubnetCidrBlock',
      description:
        'Associates a CIDR block with your subnet. You can only associate a single IPv6 CIDR block with your subnet. An IPv6 CIDR block must have a prefix length of /64.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(AssociateSubnetCidrBlockResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'AssociateSubnetCidrBlock'", Version: "'2016-11-15'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
