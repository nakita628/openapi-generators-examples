import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceContentionFaultSchema,
  AlreadyExistsFaultSchema,
  LimitExceededFaultSchema,
} from '../components'

export const actionPutScheduledUpdateGroupActionHandler = new Hono()
  .get(
    '/#Action=PutScheduledUpdateGroupAction',
    describeRoute({
      operationId: 'GET_PutScheduledUpdateGroupAction',
      description:
        '<p>Creates or updates a scheduled scaling action for an Auto Scaling group.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/schedule_time.html">Scheduled scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>You can view the scheduled actions for an Auto Scaling group using the <a>DescribeScheduledActions</a> API call. If you are no longer using a scheduled action, you can delete it by calling the <a>DeleteScheduledAction</a> API.</p> <p>If you try to schedule your action in the past, Amazon EC2 Auto Scaling returns an error message.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'AlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(AlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'LimitExceededFault',
          content: { 'text/xml': { schema: resolver(LimitExceededFaultSchema) } },
        },
        '482': {
          description: 'ResourceContentionFault',
          content: { 'text/xml': { schema: resolver(ResourceContentionFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        AutoScalingGroupName: z.string().min(1).max(255),
        ScheduledActionName: z.string().min(1).max(255),
        Time: z.iso.datetime({ offset: true }).exactOptional(),
        StartTime: z.iso.datetime({ offset: true }).exactOptional(),
        EndTime: z.iso.datetime({ offset: true }).exactOptional(),
        Recurrence: z.string().min(1).max(255).exactOptional(),
        MinSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        MaxSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        DesiredCapacity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        TimeZone: z.string().min(1).max(255).exactOptional(),
        Action: z.literal('PutScheduledUpdateGroupAction'),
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
    '/#Action=PutScheduledUpdateGroupAction',
    describeRoute({
      operationId: 'POST_PutScheduledUpdateGroupAction',
      description:
        '<p>Creates or updates a scheduled scaling action for an Auto Scaling group.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/schedule_time.html">Scheduled scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>You can view the scheduled actions for an Auto Scaling group using the <a>DescribeScheduledActions</a> API call. If you are no longer using a scheduled action, you can delete it by calling the <a>DeleteScheduledAction</a> API.</p> <p>If you try to schedule your action in the past, Amazon EC2 Auto Scaling returns an error message.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'AlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(AlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'LimitExceededFault',
          content: { 'text/xml': { schema: resolver(LimitExceededFaultSchema) } },
        },
        '482': {
          description: 'ResourceContentionFault',
          content: { 'text/xml': { schema: resolver(ResourceContentionFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('PutScheduledUpdateGroupAction'),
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
