import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ResourceContentionFaultSchema } from '../components'

export const actionDeleteScheduledActionHandler = new Hono()
  .get(
    '/#Action=DeleteScheduledAction',
    describeRoute({
      operationId: 'GET_DeleteScheduledAction',
      description: 'Deletes the specified scheduled action.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ResourceContentionFault',
          content: { 'text/xml': { schema: resolver(ResourceContentionFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        ScheduledActionName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        Action: v.literal('DeleteScheduledAction'),
        Version: v.literal('2011-01-01'),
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
    '/#Action=DeleteScheduledAction',
    describeRoute({
      operationId: 'POST_DeleteScheduledAction',
      description: 'Deletes the specified scheduled action.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ResourceContentionFault',
          content: { 'text/xml': { schema: resolver(ResourceContentionFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('DeleteScheduledAction'), Version: v.literal('2011-01-01') }),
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
