import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UserNotFoundFaultSchema,
  InvalidParameterCombinationExceptionSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  DescribeUsersResultSchema,
  FilterNameSchema,
  FilterValueSchema,
} from '../components'

export const actionDescribeUsersHandler = new Hono()
  .get(
    '/#Action=DescribeUsers',
    describeRoute({
      operationId: 'GET_DescribeUsers',
      description: 'Returns a list of users.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeUsersResultSchema) } },
        },
        '480': {
          description: 'UserNotFoundFault',
          content: { 'text/xml': { schema: resolver(UserNotFoundFaultSchema) } },
        },
        '481': {
          description: 'ServiceLinkedRoleNotFoundFault',
          content: { 'text/xml': { schema: resolver(ServiceLinkedRoleNotFoundFaultSchema) } },
        },
        '482': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Engine: z
          .string()
          .regex(/[a-zA-Z]*/)
          .exactOptional(),
        UserId: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z0-9\-]*/)
          .min(1)
          .exactOptional(),
        Filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .object({
                  Name: z.intersection(
                    FilterNameSchema,
                    z
                      .any()
                      .meta({ description: 'The property being filtered. For example, UserId.' }),
                  ),
                  Values: z.intersection(
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(FilterValueSchema).min(1),
                    ),
                    z
                      .any()
                      .meta({
                        description: 'The property values to filter on. For example, "user-123".',
                      }),
                  ),
                })
                .meta({
                  description:
                    'Used to streamline results of a search based on the property being filtered.',
                }),
            ),
          )
          .exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeUsers'),
        Version: z.literal('2015-02-02'),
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
    '/#Action=DescribeUsers',
    describeRoute({
      operationId: 'POST_DescribeUsers',
      description: 'Returns a list of users.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeUsersResultSchema) } },
        },
        '480': {
          description: 'UserNotFoundFault',
          content: { 'text/xml': { schema: resolver(UserNotFoundFaultSchema) } },
        },
        '481': {
          description: 'ServiceLinkedRoleNotFoundFault',
          content: { 'text/xml': { schema: resolver(ServiceLinkedRoleNotFoundFaultSchema) } },
        },
        '482': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeUsers'),
        Version: z.literal('2015-02-02'),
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
