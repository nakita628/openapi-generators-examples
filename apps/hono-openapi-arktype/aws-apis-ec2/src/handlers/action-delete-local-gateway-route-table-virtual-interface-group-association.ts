import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationResultSchema } from '../components'

export const actionDeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationHandler = new Hono()
  .get(
    '/#Action=DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation',
    describeRoute({
      operationId: 'GET_DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation',
      description: ' Deletes a local gateway route table virtual interface group association. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationResultSchema,
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        LocalGatewayRouteTableVirtualInterfaceGroupAssociationId: 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation'",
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
    '/#Action=DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation',
    describeRoute({
      operationId: 'POST_DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation',
      description: ' Deletes a local gateway route table virtual interface group association. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationResultSchema,
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        Action: "'DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation'",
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
