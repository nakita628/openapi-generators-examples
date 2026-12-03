import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationResultSchema,
  TagSchema,
  ResourceTypeSchema,
} from '../components'

export const actionCreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationHandler = new Hono()
  .get(
    '/#Action=CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation',
    describeRoute({
      operationId: 'GET_CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation',
      description: ' Creates a local gateway route table virtual interface group association. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationResultSchema,
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        LocalGatewayRouteTableId: z.string(),
        LocalGatewayVirtualInterfaceGroupId: z.string(),
        TagSpecification: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.intersection(
                z
                  .object({
                    ResourceType: z
                      .intersection(
                        ResourceTypeSchema,
                        z.any().meta({ description: 'The type of resource to tag on creation.' }),
                      )
                      .exactOptional(),
                    Tags: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.intersection(TagSchema, z.any())),
                        ),
                        z.any().meta({ description: 'The tags to apply to the resource.' }),
                      )
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      "<p>The tags to apply to a resource when the resource is being created. When you specify a tag, you must specify the resource type to tag, otherwise the request will fail.</p> <note> <p>The <code>Valid Values</code> lists all the resource types that can be tagged. However, the action you're using might not support tagging all of these resource types. If you try to tag a resource type that is unsupported for the action you're using, you'll get an error.</p> </note>",
                  }),
                z.any(),
              ),
            ),
          )
          .exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation'),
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
    '/#Action=CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation',
    describeRoute({
      operationId: 'POST_CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation',
      description: ' Creates a local gateway route table virtual interface group association. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationResultSchema,
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation'),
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
