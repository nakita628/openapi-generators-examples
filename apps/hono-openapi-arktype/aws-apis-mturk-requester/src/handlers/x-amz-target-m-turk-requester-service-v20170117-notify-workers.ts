import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MTurkRequesterServiceV20170117.NotifyWorkers'",
    }),
  ),
  validator('json', NotifyWorkersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
