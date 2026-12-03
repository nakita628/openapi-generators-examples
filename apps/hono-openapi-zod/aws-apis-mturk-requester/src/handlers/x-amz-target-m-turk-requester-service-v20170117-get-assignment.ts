import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('MTurkRequesterServiceV20170117.GetAssignment'),
    }),
  ),
  validator('json', GetAssignmentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
