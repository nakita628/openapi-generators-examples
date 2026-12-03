import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  StringSchema,
  DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsResultSchema,
  LocalGatewayRouteTableVirtualInterfaceGroupAssociationIdSchema,
} from '../components'

export const actionDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsHandler =
  new Hono()
    .get(
      '/#Action=DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations',
      describeRoute({
        operationId: 'GET_DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations',
        description:
          'Describes the associations between virtual interface groups and local gateway route tables.',
        responses: {
          '200': {
            description: 'Success',
            content: {
              'text/xml': {
                schema: resolver(
                  DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsResultSchema,
                ),
              },
            },
          },
        },
      }),
      validator(
        'query',
        z.object({
          LocalGatewayRouteTableVirtualInterfaceGroupAssociationId: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.intersection(
                  LocalGatewayRouteTableVirtualInterfaceGroupAssociationIdSchema,
                  z.any(),
                ),
              ),
            )
            .exactOptional(),
          Filter: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.intersection(
                  z
                    .object({
                      Name: z
                        .intersection(
                          StringSchema,
                          z
                            .any()
                            .meta({
                              description:
                                'The name of the filter. Filter names are case-sensitive.',
                            }),
                        )
                        .exactOptional(),
                      Values: z
                        .intersection(
                          z.preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.intersection(StringSchema, z.any())),
                          ),
                          z
                            .any()
                            .meta({
                              description:
                                'The filter values. Filter values are case-sensitive. If you specify multiple values for a filter, the values are joined with an <code>OR</code>, and the request returns all results that match any of the specified values.',
                            }),
                        )
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        '<p>A filter name and value pair that is used to return a more specific list of results from a describe operation. Filters can be used to match a set of resources by specific criteria, such as tags, attributes, or IDs.</p> <p>If you specify multiple filters, the filters are joined with an <code>AND</code>, and the request returns only results that match all of the specified filters.</p>',
                    }),
                  z.any(),
                ),
              ),
            )
            .exactOptional(),
          MaxResults: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(5).max(1000),
            )
            .exactOptional(),
          NextToken: z.string().exactOptional(),
          DryRun: z.stringbool().exactOptional(),
          Action: z.literal('DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations'),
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
      '/#Action=DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations',
      describeRoute({
        operationId: 'POST_DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations',
        description:
          'Describes the associations between virtual interface groups and local gateway route tables.',
        responses: {
          '200': {
            description: 'Success',
            content: {
              'text/xml': {
                schema: resolver(
                  DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsResultSchema,
                ),
              },
            },
          },
        },
      }),
      validator(
        'query',
        z.object({
          MaxResults: z.string().exactOptional(),
          NextToken: z.string().exactOptional(),
          Action: z.literal('DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations'),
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
