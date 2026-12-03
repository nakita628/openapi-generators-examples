import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        v.object({
          LocalGatewayRouteTableVirtualInterfaceGroupAssociationId: v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.intersect([
                  LocalGatewayRouteTableVirtualInterfaceGroupAssociationIdSchema,
                  v.any(),
                ]),
              ),
            ),
          ),
          Filter: v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.intersect([
                  v.pipe(
                    v.partial(
                      v.object({
                        Name: v.intersect([
                          StringSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              'The name of the filter. Filter names are case-sensitive.',
                            ),
                          ),
                        ]),
                        Values: v.intersect([
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.intersect([StringSchema, v.any()])),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              'The filter values. Filter values are case-sensitive. If you specify multiple values for a filter, the values are joined with an <code>OR</code>, and the request returns all results that match any of the specified values.',
                            ),
                          ),
                        ]),
                      }),
                    ),
                    v.description(
                      '<p>A filter name and value pair that is used to return a more specific list of results from a describe operation. Filters can be used to match a set of resources by specific criteria, such as tags, attributes, or IDs.</p> <p>If you specify multiple filters, the filters are joined with an <code>AND</code>, and the request returns only results that match all of the specified filters.</p>',
                    ),
                  ),
                  v.any(),
                ]),
              ),
            ),
          ),
          MaxResults: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 5, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(5),
              v.maxValue(1000),
            ),
          ),
          NextToken: v.optional(v.string()),
          DryRun: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          Action: v.literal('DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations'),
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
        v.object({
          MaxResults: v.optional(v.string()),
          NextToken: v.optional(v.string()),
          Action: v.literal('DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations'),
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
