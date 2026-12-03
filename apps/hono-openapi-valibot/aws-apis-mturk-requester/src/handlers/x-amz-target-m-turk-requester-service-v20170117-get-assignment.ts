import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ServiceFaultSchema,
  RequestErrorSchema,
  GetAssignmentResponseSchema,
  GetAssignmentRequestSchema,
} from '../components'

export const xAmzTargetMTurkRequesterServiceV20170117GetAssignmentHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetAssignment',
  describeRoute({
    operationId: 'GetAssignment',
    description:
      ' The <code>GetAssignment</code> operation retrieves the details of the specified Assignment. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetAssignmentResponseSchema) } },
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('MTurkRequesterServiceV20170117.GetAssignment'),
    }),
  ),
  validator('json', GetAssignmentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
