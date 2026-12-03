import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ServiceFaultSchema,
  RequestErrorSchema,
  DeleteWorkerBlockResponseSchema,
  DeleteWorkerBlockRequestSchema,
} from '../components'

export const xAmzTargetMTurkRequesterServiceV20170117DeleteWorkerBlockHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteWorkerBlock',
  describeRoute({
    operationId: 'DeleteWorkerBlock',
    description:
      'The <code>DeleteWorkerBlock</code> operation allows you to reinstate a blocked Worker to work on your HITs. This operation reverses the effects of the CreateWorkerBlock operation. You need the Worker ID to use this operation. If the Worker ID is missing or invalid, this operation fails and returns the message “WorkerId is invalid.” If the specified Worker is not blocked, this operation returns successfully.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteWorkerBlockResponseSchema) } },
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
      'x-amz-target': "'MTurkRequesterServiceV20170117.DeleteWorkerBlock'",
    }),
  ),
  validator('json', DeleteWorkerBlockRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
