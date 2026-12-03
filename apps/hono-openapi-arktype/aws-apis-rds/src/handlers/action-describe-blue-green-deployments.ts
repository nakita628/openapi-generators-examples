import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BlueGreenDeploymentNotFoundFaultSchema,
  StringSchema,
  DescribeBlueGreenDeploymentsResponseSchema,
} from '../components'

export const actionDescribeBlueGreenDeploymentsHandler = new Hono()
  .get(
    '/#Action=DescribeBlueGreenDeployments',
    describeRoute({
      operationId: 'GET_DescribeBlueGreenDeployments',
      description:
        '<p>Describes one or more blue/green deployments.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/blue-green-deployments.html"> Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon Aurora User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeBlueGreenDeploymentsResponseSchema) } },
        },
        '480': {
          description: 'BlueGreenDeploymentNotFoundFault',
          content: { 'text/xml': { schema: resolver(BlueGreenDeploymentNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'BlueGreenDeploymentIdentifier?': type('string')
          .and(/[A-Za-z][0-9A-Za-z-:._]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'Filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type({
                Name: type(StringSchema).and(
                  type('unknown').describe(
                    'The name of the filter. Filter names are case-sensitive.',
                  ),
                ),
                Values: type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type(StringSchema).and('unknown')).array(),
                  ),
                ).and(
                  type('unknown').describe(
                    'One or more filter values. Filter values are case-sensitive.',
                  ),
                ),
              }).describe(
                '<p>A filter name and value pair that is used to return a more specific list of results from a describe operation. Filters can be used to match a set of resources by specific criteria, such as IDs. The filters supported by a describe operation are documented with the describe operation.</p> <note> <p>Currently, wildcards are not supported in filters.</p> </note> <p>The following actions can be filtered:</p> <ul> <li> <p> <code>DescribeDBClusterBacktracks</code> </p> </li> <li> <p> <code>DescribeDBClusterEndpoints</code> </p> </li> <li> <p> <code>DescribeDBClusters</code> </p> </li> <li> <p> <code>DescribeDBInstances</code> </p> </li> <li> <p> <code>DescribePendingMaintenanceActions</code> </p> </li> </ul>',
              ),
            ).and('unknown'),
          ).array(),
        ),
        'Marker?': 'string',
        'MaxRecords?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 20 & number.integer <= 100'),
        Action: "'DescribeBlueGreenDeployments'",
        Version: "'2014-10-31'",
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
    '/#Action=DescribeBlueGreenDeployments',
    describeRoute({
      operationId: 'POST_DescribeBlueGreenDeployments',
      description:
        '<p>Describes one or more blue/green deployments.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/blue-green-deployments.html"> Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon Aurora User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeBlueGreenDeploymentsResponseSchema) } },
        },
        '480': {
          description: 'BlueGreenDeploymentNotFoundFault',
          content: { 'text/xml': { schema: resolver(BlueGreenDeploymentNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        Action: "'DescribeBlueGreenDeployments'",
        Version: "'2014-10-31'",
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
