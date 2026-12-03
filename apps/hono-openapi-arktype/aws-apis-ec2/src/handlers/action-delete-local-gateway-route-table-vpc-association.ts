import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DeleteLocalGatewayRouteTableVpcAssociationResultSchema } from '../components'

export const actionDeleteLocalGatewayRouteTableVpcAssociationHandler = new Hono()
  .get(
    '/#Action=DeleteLocalGatewayRouteTableVpcAssociation',
    describeRoute({
      operationId: 'GET_DeleteLocalGatewayRouteTableVpcAssociation',
      description: 'Deletes the specified association between a VPC and local gateway route table.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(DeleteLocalGatewayRouteTableVpcAssociationResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        LocalGatewayRouteTableVpcAssociationId: 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'DeleteLocalGatewayRouteTableVpcAssociation'",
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
    '/#Action=DeleteLocalGatewayRouteTableVpcAssociation',
    describeRoute({
      operationId: 'POST_DeleteLocalGatewayRouteTableVpcAssociation',
      description: 'Deletes the specified association between a VPC and local gateway route table.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(DeleteLocalGatewayRouteTableVpcAssociationResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'DeleteLocalGatewayRouteTableVpcAssociation'", Version: "'2016-11-15'" }),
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
