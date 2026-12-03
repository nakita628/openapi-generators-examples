import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        ExportTaskIdentifier: v.optional(v.string()),
        SourceArn: v.optional(v.string()),
        Filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.intersect([
                v.pipe(
                  v.object({
                    Name: v.intersect([
                      StringSchema,
                      v.pipe(
                        v.any(),
                        v.description('The name of the filter. Filter names are case-sensitive.'),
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
                          'One or more filter values. Filter values are case-sensitive.',
                        ),
                      ),
                    ]),
                  }),
                  v.description(
                    '<p>A filter name and value pair that is used to return a more specific list of results from a describe operation. Filters can be used to match a set of resources by specific criteria, such as IDs. The filters supported by a describe operation are documented with the describe operation.</p> <note> <p>Currently, wildcards are not supported in filters.</p> </note> <p>The following actions can be filtered:</p> <ul> <li> <p> <code>DescribeDBClusterBacktracks</code> </p> </li> <li> <p> <code>DescribeDBClusterEndpoints</code> </p> </li> <li> <p> <code>DescribeDBClusters</code> </p> </li> <li> <p> <code>DescribeDBInstances</code> </p> </li> <li> <p> <code>DescribePendingMaintenanceActions</code> </p> </li> </ul>',
                  ),
                ),
                v.any(),
              ]),
            ),
          ),
        ),
        Marker: v.optional(v.string()),
        MaxRecords: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 20, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(20),
            v.maxValue(100),
          ),
        ),
        SourceType: v.optional(v.picklist(['SNAPSHOT', 'CLUSTER'])),
        Action: v.literal('DescribeExportTasks'),
        Version: v.literal('2014-10-31'),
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
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeExportTasks'),
        Version: v.literal('2014-10-31'),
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
