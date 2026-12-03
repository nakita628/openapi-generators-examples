import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ServiceFaultSchema,
  RequestErrorSchema,
  NotifyWorkersResponseSchema,
  NotifyWorkersRequestSchema,
} from '../components'

export const xAmzTargetMTurkRequesterServiceV20170117NotifyWorkersHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.NotifyWorkers',
  describeRoute({
    operationId: 'NotifyWorkers',
    description:
      ' The <code>NotifyWorkers</code> operation sends an email to one or more Workers that you specify with the Worker ID. You can specify up to 100 Worker IDs to send the same message with a single call to the NotifyWorkers operation. The NotifyWorkers operation will send a notification email to a Worker only if you have previously approved or rejected work from the Worker. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(NotifyWorkersResponseSchema) } },
      },
      '480': {
        description: 'ServiceFault',
        content: { 'application/json': { schema: resolver(ServiceFaultSchema) } },
      },
      '481': {
        description: 'RequestError',
        content: { 'application/json': { schema: resolver(RequestErrorSchema) } },
      },
    },
  }),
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
      'x-amz-target': z.literal('MTurkRequesterServiceV20170117.NotifyWorkers'),
    }),
  ),
  validator('json', NotifyWorkersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
