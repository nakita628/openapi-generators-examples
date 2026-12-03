import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DBInstanceNotFoundFaultSchema, StringSchema, DBInstanceMessageSchema } from '../components'

export const actionDescribeDbInstancesHandler = new Hono()
  .get(
    '/#Action=DescribeDBInstances',
    describeRoute({
      operationId: 'GET_DescribeDBInstances',
      description:
        'Returns information about provisioned Amazon DocumentDB instances. This API supports pagination.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DBInstanceMessageSchema) } },
        },
        '480': {
          description: 'DBInstanceNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBInstanceNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        DBInstanceIdentifier: v.optional(v.string()),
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
                        v.description('The name of the filter. Filter names are case sensitive.'),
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
                          'One or more filter values. Filter values are case sensitive.',
                        ),
                      ),
                    ]),
                  }),
                  v.description(
                    '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
                  ),
                ),
                v.any(),
              ]),
            ),
          ),
        ),
        MaxRecords: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeDBInstances'),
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
    '/#Action=DescribeDBInstances',
    describeRoute({
      operationId: 'POST_DescribeDBInstances',
      description:
        'Returns information about provisioned Amazon DocumentDB instances. This API supports pagination.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DBInstanceMessageSchema) } },
        },
        '480': {
          description: 'DBInstanceNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBInstanceNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeDBInstances'),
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
