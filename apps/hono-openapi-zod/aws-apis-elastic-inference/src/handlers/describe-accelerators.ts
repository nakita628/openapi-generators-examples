import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BadRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalServerExceptionSchema,
  DescribeAcceleratorsResponseSchema,
  AcceleratorIdSchema,
  FilterSchema,
} from '../components'

export const describeAcceleratorsHandler = new Hono().post(
  '/describe-accelerators',
  describeRoute({
    operationId: 'DescribeAccelerators',
    description:
      '<p> Describes information over a provided set of accelerators belonging to an account. </p> <p> February 15, 2023: Starting April 15, 2023, AWS will not onboard new customers to Amazon Elastic Inference (EI), and will help current customers migrate their workloads to options that offer better price and performance. After April 15, 2023, new customers will not be able to launch instances with Amazon EI accelerators in Amazon SageMaker, Amazon ECS, or Amazon EC2. However, customers who have used Amazon EI at least once during the past 30-day period are considered current customers and will be able to continue using the service. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeAcceleratorsResponseSchema) } },
      },
      '480': {
        description: 'BadRequestException',
        content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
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
  validator(
    'json',
    z.object({
      acceleratorIds: z
        .array(AcceleratorIdSchema)
        .min(0)
        .max(1000)
        .meta({ description: ' The IDs of the accelerators to describe. ' })
        .exactOptional(),
      filters: z
        .array(FilterSchema)
        .min(0)
        .max(100)
        .meta({
          description:
            ' One or more filters. Filter names and values are case-sensitive. Valid filter names are: accelerator-types: can provide a list of accelerator type names to filter for. instance-id: can provide a list of EC2 instance ids to filter for. ',
        })
        .exactOptional(),
      maxResults: z
        .int()
        .min(0)
        .max(100)
        .meta({
          description:
            " The total number of items to return in the command's output. If the total number of items available is more than the value specified, a NextToken is provided in the command's output. To resume pagination, provide the NextToken value in the starting-token argument of a subsequent command. Do not use the NextToken response element directly outside of the AWS CLI. ",
        })
        .exactOptional(),
      nextToken: z
        .string()
        .regex(/^[A-Za-z0-9+\/]+={0,2}$/)
        .min(1)
        .max(2048)
        .meta({
          description:
            ' A token to specify where to start paginating. This is the NextToken from a previously truncated response. ',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
