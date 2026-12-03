import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        LocalGatewayRouteTableVpcAssociationId: v.string(),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('DeleteLocalGatewayRouteTableVpcAssociation'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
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
      v.object({
        Action: v.literal('DeleteLocalGatewayRouteTableVpcAssociation'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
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
    (c) => { throw new Error('Not implemented') },
  )
