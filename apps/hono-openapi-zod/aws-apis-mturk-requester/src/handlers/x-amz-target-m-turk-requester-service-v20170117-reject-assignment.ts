import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ServiceFaultSchema,
  RequestErrorSchema,
  RejectAssignmentResponseSchema,
  RejectAssignmentRequestSchema,
} from '../components'

export const xAmzTargetMTurkRequesterServiceV20170117RejectAssignmentHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.RejectAssignment',
  describeRoute({
    operationId: 'RejectAssignment',
    description:
      '<p> The <code>RejectAssignment</code> operation rejects the results of a completed assignment. </p> <p> You can include an optional feedback message with the rejection, which the Worker can see in the Status section of the web site. When you include a feedback message with the rejection, it helps the Worker understand why the assignment was rejected, and can improve the quality of the results the Worker submits in the future. </p> <p> Only the Requester who created the HIT can reject an assignment for the HIT. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(RejectAssignmentResponseSchema) } },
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
      'x-amz-target': z.literal('MTurkRequesterServiceV20170117.RejectAssignment'),
    }),
  ),
  validator('json', RejectAssignmentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
