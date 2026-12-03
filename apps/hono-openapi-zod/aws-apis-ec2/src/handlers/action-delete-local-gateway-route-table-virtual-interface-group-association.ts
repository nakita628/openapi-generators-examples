import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        LocalGatewayRouteTableVirtualInterfaceGroupAssociationId: z.string(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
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
      z.object({
        Action: z.literal('DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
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
    (c) => { throw new Error('Not implemented') },
  )
