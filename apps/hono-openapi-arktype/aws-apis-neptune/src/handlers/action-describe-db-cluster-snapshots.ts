import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DBClusterSnapshotNotFoundFaultSchema,
  StringSchema,
  DBClusterSnapshotMessageSchema,
} from '../components'

export const actionDescribeDbClusterSnapshotsHandler = new Hono()
  .get(
    '/#Action=DescribeDBClusterSnapshots',
    describeRoute({
      operationId: 'GET_DescribeDBClusterSnapshots',
      description:
        'Returns information about DB cluster snapshots. This API action supports pagination.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DBClusterSnapshotMessageSchema) } },
        },
        '480': {
          description: 'DBClusterSnapshotNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterSnapshotNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'DBClusterIdentifier?': 'string',
        'DBClusterSnapshotIdentifier?': 'string',
        'SnapshotType?': 'string',
        'Filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type({
                Name: type(StringSchema).and(
                  type('unknown').describe('This parameter is not currently supported.'),
                ),
                Values: type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type(StringSchema).and('unknown')).array(),
                  ),
                ).and(type('unknown').describe('This parameter is not currently supported.')),
              }).describe('This type is not currently supported.'),
            ).and('unknown'),
          ).array(),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': 'string',
        'IncludeShared?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'IncludePublic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'DescribeDBClusterSnapshots'",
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
    '/#Action=DescribeDBClusterSnapshots',
    describeRoute({
      operationId: 'POST_DescribeDBClusterSnapshots',
      description:
        'Returns information about DB cluster snapshots. This API action supports pagination.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DBClusterSnapshotMessageSchema) } },
        },
        '480': {
          description: 'DBClusterSnapshotNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterSnapshotNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        Action: "'DescribeDBClusterSnapshots'",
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
