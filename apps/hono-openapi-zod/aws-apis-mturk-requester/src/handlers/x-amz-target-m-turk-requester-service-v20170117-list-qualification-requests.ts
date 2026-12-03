import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ServiceFaultSchema,
  RequestErrorSchema,
  ListQualificationRequestsResponseSchema,
  ListQualificationRequestsRequestSchema,
} from '../components'

export const xAmzTargetMTurkRequesterServiceV20170117ListQualificationRequestsHandler =
  new Hono().post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationRequests',
    describeRoute({
      operationId: 'ListQualificationRequests',
      description:
        ' The <code>ListQualificationRequests</code> operation retrieves requests for Qualifications of a particular Qualification type. The owner of the Qualification type calls this operation to poll for pending requests, and accepts them using the AcceptQualification operation. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListQualificationRequestsResponseSchema) },
          },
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
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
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
        'x-amz-target': z.literal('MTurkRequesterServiceV20170117.ListQualificationRequests'),
      }),
    ),
    validator('json', ListQualificationRequestsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
