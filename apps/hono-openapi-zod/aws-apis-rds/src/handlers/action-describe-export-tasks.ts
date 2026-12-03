import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ExportTaskNotFoundFaultSchema,
  StringSchema,
  ExportTasksMessageSchema,
} from '../components'

export const actionDescribeExportTasksHandler = new Hono()
  .get(
    '/#Action=DescribeExportTasks',
    describeRoute({
      operationId: 'GET_DescribeExportTasks',
      description:
        'Returns information about a snapshot or cluster export to Amazon S3. This API operation supports pagination.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ExportTasksMessageSchema) } },
        },
        '480': {
          description: 'ExportTaskNotFoundFault',
          content: { 'text/xml': { schema: resolver(ExportTaskNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ExportTaskIdentifier: z.string().exactOptional(),
        SourceArn: z.string().exactOptional(),
        Filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.intersection(
                z
                  .object({
                    Name: z.intersection(
                      StringSchema,
                      z
                        .any()
                        .meta({
                          description: 'The name of the filter. Filter names are case-sensitive.',
                        }),
                    ),
                    Values: z.intersection(
                      z.preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.intersection(StringSchema, z.any())),
                      ),
                      z
                        .any()
                        .meta({
                          description:
                            'One or more filter values. Filter values are case-sensitive.',
                        }),
                    ),
                  })
                  .meta({
                    description:
                      '<p>A filter name and value pair that is used to return a more specific list of results from a describe operation. Filters can be used to match a set of resources by specific criteria, such as IDs. The filters supported by a describe operation are documented with the describe operation.</p> <note> <p>Currently, wildcards are not supported in filters.</p> </note> <p>The following actions can be filtered:</p> <ul> <li> <p> <code>DescribeDBClusterBacktracks</code> </p> </li> <li> <p> <code>DescribeDBClusterEndpoints</code> </p> </li> <li> <p> <code>DescribeDBClusters</code> </p> </li> <li> <p> <code>DescribeDBInstances</code> </p> </li> <li> <p> <code>DescribePendingMaintenanceActions</code> </p> </li> </ul>',
                  }),
                z.any(),
              ),
            ),
          )
          .exactOptional(),
        Marker: z.string().exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(20).max(100),
          )
          .exactOptional(),
        SourceType: z.enum(['SNAPSHOT', 'CLUSTER']).exactOptional(),
        Action: z.literal('DescribeExportTasks'),
        Version: z.literal('2014-10-31'),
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
    '/#Action=DescribeExportTasks',
    describeRoute({
      operationId: 'POST_DescribeExportTasks',
      description:
        'Returns information about a snapshot or cluster export to Amazon S3. This API operation supports pagination.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ExportTasksMessageSchema) } },
        },
        '480': {
          description: 'ExportTaskNotFoundFault',
          content: { 'text/xml': { schema: resolver(ExportTaskNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeExportTasks'),
        Version: z.literal('2014-10-31'),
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
