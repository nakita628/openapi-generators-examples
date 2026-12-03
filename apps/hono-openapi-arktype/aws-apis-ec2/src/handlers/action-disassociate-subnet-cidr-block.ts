import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DisassociateSubnetCidrBlockResultSchema } from '../components'

export const actionDisassociateSubnetCidrBlockHandler = new Hono()
  .get(
    '/#Action=DisassociateSubnetCidrBlock',
    describeRoute({
      operationId: 'GET_DisassociateSubnetCidrBlock',
      description:
        'Disassociates a CIDR block from a subnet. Currently, you can disassociate an IPv6 CIDR block only. You must detach or delete all gateways and resources that are associated with the CIDR block before you can disassociate it. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DisassociateSubnetCidrBlockResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        AssociationId: 'string',
        Action: "'DisassociateSubnetCidrBlock'",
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
    '/#Action=DisassociateSubnetCidrBlock',
    describeRoute({
      operationId: 'POST_DisassociateSubnetCidrBlock',
      description:
        'Disassociates a CIDR block from a subnet. Currently, you can disassociate an IPv6 CIDR block only. You must detach or delete all gateways and resources that are associated with the CIDR block before you can disassociate it. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DisassociateSubnetCidrBlockResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'DisassociateSubnetCidrBlock'", Version: "'2016-11-15'" })),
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
