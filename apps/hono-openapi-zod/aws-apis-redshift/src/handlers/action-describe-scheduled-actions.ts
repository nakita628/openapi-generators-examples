import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  StringSchema,
  UnauthorizedOperationSchema,
  ScheduledActionNotFoundFaultSchema,
  ScheduledActionsMessageSchema,
  ScheduledActionFilterNameSchema,
} from '../components'

export const actionDescribeScheduledActionsHandler = new Hono()
  .get(
    '/#Action=DescribeScheduledActions',
    describeRoute({
      operationId: 'GET_DescribeScheduledActions',
      description: 'Describes properties of scheduled actions. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ScheduledActionsMessageSchema) } },
        },
        '480': {
          description: 'ScheduledActionNotFoundFault',
          content: { 'text/xml': { schema: resolver(ScheduledActionNotFoundFaultSchema) } },
        },
        '481': {
          description: 'UnauthorizedOperation',
          content: { 'text/xml': { schema: resolver(UnauthorizedOperationSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ScheduledActionName: z.string().max(2147483647).exactOptional(),
        TargetActionType: z
          .enum(['ResizeCluster', 'PauseCluster', 'ResumeCluster'])
          .exactOptional(),
        StartTime: z.iso.datetime({ offset: true }).exactOptional(),
        EndTime: z.iso.datetime({ offset: true }).exactOptional(),
        Active: z.stringbool().exactOptional(),
        Filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.intersection(
                z
                  .object({
                    Name: z.intersection(
                      ScheduledActionFilterNameSchema,
                      z.any().meta({ description: 'The type of element to filter. ' }),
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
                            'List of values. Compare if the value (of type defined by <code>Name</code>) equals an item in the list of scheduled actions. ',
                        }),
                    ),
                  })
                  .meta({
                    description: 'A set of elements to filter the returned scheduled actions. ',
                  }),
                z.any(),
              ),
            ),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Action: z.literal('DescribeScheduledActions'),
        Version: z.literal('2012-12-01'),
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
    '/#Action=DescribeScheduledActions',
    describeRoute({
      operationId: 'POST_DescribeScheduledActions',
      description: 'Describes properties of scheduled actions. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ScheduledActionsMessageSchema) } },
        },
        '480': {
          description: 'ScheduledActionNotFoundFault',
          content: { 'text/xml': { schema: resolver(ScheduledActionNotFoundFaultSchema) } },
        },
        '481': {
          description: 'UnauthorizedOperation',
          content: { 'text/xml': { schema: resolver(UnauthorizedOperationSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeScheduledActions'),
        Version: z.literal('2012-12-01'),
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
