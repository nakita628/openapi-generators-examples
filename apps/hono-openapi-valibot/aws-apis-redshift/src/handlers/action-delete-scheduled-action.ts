import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { UnauthorizedOperationSchema, ScheduledActionNotFoundFaultSchema } from '../components'

export const actionDeleteScheduledActionHandler = new Hono()
  .get(
    '/#Action=DeleteScheduledAction',
    describeRoute({
      operationId: 'GET_DeleteScheduledAction',
      description: 'Deletes a scheduled action. ',
      responses: {
        '200': { description: 'Success' },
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
      v.object({
        ScheduledActionName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Action: v.literal('DeleteScheduledAction'),
        Version: v.literal('2012-12-01'),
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
      description: 'Deletes a scheduled action. ',
      responses: {
        '200': { description: 'Success' },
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
      v.object({ Action: v.literal('DeleteScheduledAction'), Version: v.literal('2012-12-01') }),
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
