import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  StringSchema,
  DBClusterAutomatedBackupNotFoundFaultSchema,
  DBClusterAutomatedBackupMessageSchema,
} from '../components'

export const actionDescribeDbClusterAutomatedBackupsHandler = new Hono()
  .get(
    '/#Action=DescribeDBClusterAutomatedBackups',
    describeRoute({
      operationId: 'GET_DescribeDBClusterAutomatedBackups',
      description:
        '<p>Displays backups for both current and deleted DB clusters. For example, use this operation to find details about automated backups for previously deleted clusters. Current clusters are returned for both the <code>DescribeDBClusterAutomatedBackups</code> and <code>DescribeDBClusters</code> operations.</p> <p>All parameters are optional.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DBClusterAutomatedBackupMessageSchema) } },
        },
        '480': {
          description: 'DBClusterAutomatedBackupNotFoundFault',
          content: {
            'text/xml': { schema: resolver(DBClusterAutomatedBackupNotFoundFaultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'DbClusterResourceId?': 'string',
        'DBClusterIdentifier?': 'string',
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
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': 'string',
        Action: "'DescribeDBClusterAutomatedBackups'",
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
    '/#Action=DescribeDBClusterAutomatedBackups',
    describeRoute({
      operationId: 'POST_DescribeDBClusterAutomatedBackups',
      description:
        '<p>Displays backups for both current and deleted DB clusters. For example, use this operation to find details about automated backups for previously deleted clusters. Current clusters are returned for both the <code>DescribeDBClusterAutomatedBackups</code> and <code>DescribeDBClusters</code> operations.</p> <p>All parameters are optional.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DBClusterAutomatedBackupMessageSchema) } },
        },
        '480': {
          description: 'DBClusterAutomatedBackupNotFoundFault',
          content: {
            'text/xml': { schema: resolver(DBClusterAutomatedBackupNotFoundFaultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'DescribeDBClusterAutomatedBackups'", Version: "'2014-10-31'" }),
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
