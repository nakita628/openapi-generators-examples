import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
        'x-amz-target': v.literal('MTurkRequesterServiceV20170117.ListQualificationRequests'),
      }),
    ),
    validator('json', ListQualificationRequestsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
