import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { StringSchema, EventCategoriesMessageSchema } from '../components'

export const actionDescribeEventCategoriesHandler = new Hono()
  .get(
    '/#Action=DescribeEventCategories',
    describeRoute({
      operationId: 'GET_DescribeEventCategories',
      description:
        'Displays a list of categories for all event source types, or, if specified, for a specified source type. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(EventCategoriesMessageSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        SourceType: z.string().exactOptional(),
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
                          description: 'The name of the filter. Filter names are case sensitive.',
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
                            'One or more filter values. Filter values are case sensitive.',
                        }),
                    ),
                  })
                  .meta({
                    description:
                      '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
                  }),
                z.any(),
              ),
            ),
          )
          .exactOptional(),
        Action: z.literal('DescribeEventCategories'),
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
    '/#Action=DescribeEventCategories',
    describeRoute({
      operationId: 'POST_DescribeEventCategories',
      description:
        'Displays a list of categories for all event source types, or, if specified, for a specified source type. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(EventCategoriesMessageSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DescribeEventCategories'), Version: z.literal('2014-10-31') }),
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
