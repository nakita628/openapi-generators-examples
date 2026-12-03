import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceContentionFaultSchema,
  LimitExceededFaultSchema,
  CancelInstanceRefreshAnswerSchema,
  ActiveInstanceRefreshNotFoundFaultSchema,
} from '../components'

export const actionCancelInstanceRefreshHandler = new Hono()
  .get(
    '/#Action=CancelInstanceRefresh',
    describeRoute({
      operationId: 'GET_CancelInstanceRefresh',
      description:
        '<p>Cancels an instance refresh or rollback that is in progress. If an instance refresh or rollback is not in progress, an <code>ActiveInstanceRefreshNotFound</code> error occurs.</p> <p>This operation is part of the <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-instance-refresh.html">instance refresh feature</a> in Amazon EC2 Auto Scaling, which helps you update instances in your Auto Scaling group after you make configuration changes.</p> <p>When you cancel an instance refresh, this does not roll back any changes that it made. Use the <a>RollbackInstanceRefresh</a> API to roll back instead.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CancelInstanceRefreshAnswerSchema) } },
        },
        '480': {
          description: 'LimitExceededFault',
          content: { 'text/xml': { schema: resolver(LimitExceededFaultSchema) } },
        },
        '481': {
          description: 'ResourceContentionFault',
          content: { 'text/xml': { schema: resolver(ResourceContentionFaultSchema) } },
        },
        '482': {
          description: 'ActiveInstanceRefreshNotFoundFault',
          content: { 'text/xml': { schema: resolver(ActiveInstanceRefreshNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        AutoScalingGroupName: z.string().min(1).max(255),
        Action: z.literal('CancelInstanceRefresh'),
        Version: z.literal('2011-01-01'),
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
    '/#Action=CancelInstanceRefresh',
    describeRoute({
      operationId: 'POST_CancelInstanceRefresh',
      description:
        '<p>Cancels an instance refresh or rollback that is in progress. If an instance refresh or rollback is not in progress, an <code>ActiveInstanceRefreshNotFound</code> error occurs.</p> <p>This operation is part of the <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-instance-refresh.html">instance refresh feature</a> in Amazon EC2 Auto Scaling, which helps you update instances in your Auto Scaling group after you make configuration changes.</p> <p>When you cancel an instance refresh, this does not roll back any changes that it made. Use the <a>RollbackInstanceRefresh</a> API to roll back instead.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CancelInstanceRefreshAnswerSchema) } },
        },
        '480': {
          description: 'LimitExceededFault',
          content: { 'text/xml': { schema: resolver(LimitExceededFaultSchema) } },
        },
        '481': {
          description: 'ResourceContentionFault',
          content: { 'text/xml': { schema: resolver(ResourceContentionFaultSchema) } },
        },
        '482': {
          description: 'ActiveInstanceRefreshNotFoundFault',
          content: { 'text/xml': { schema: resolver(ActiveInstanceRefreshNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('CancelInstanceRefresh'), Version: z.literal('2011-01-01') }),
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
