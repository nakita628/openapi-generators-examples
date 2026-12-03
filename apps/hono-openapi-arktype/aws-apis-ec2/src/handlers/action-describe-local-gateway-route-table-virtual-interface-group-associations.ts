import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        type({
          'LocalGatewayRouteTableVirtualInterfaceGroupAssociationId?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(LocalGatewayRouteTableVirtualInterfaceGroupAssociationIdSchema).and('unknown'),
            ).array(),
          ),
          'Filter?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type({
                  'Name?': type(StringSchema).and(
                    type('unknown').describe(
                      'The name of the filter. Filter names are case-sensitive.',
                    ),
                  ),
                  'Values?': type(
                    type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(type(StringSchema).and('unknown')).array(),
                    ),
                  ).and(
                    type('unknown').describe(
                      'The filter values. Filter values are case-sensitive. If you specify multiple values for a filter, the values are joined with an <code>OR</code>, and the request returns all results that match any of the specified values.',
                    ),
                  ),
                }).describe(
                  '<p>A filter name and value pair that is used to return a more specific list of results from a describe operation. Filters can be used to match a set of resources by specific criteria, such as tags, attributes, or IDs.</p> <p>If you specify multiple filters, the filters are joined with an <code>AND</code>, and the request returns only results that match all of the specified filters.</p>',
                ),
              ).and('unknown'),
            ).array(),
          ),
          'MaxResults?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 5 & number.integer <= 1000'),
          'NextToken?': 'string',
          'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          Action: "'DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations'",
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
        type({
          'MaxResults?': 'string',
          'NextToken?': 'string',
          Action: "'DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations'",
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
