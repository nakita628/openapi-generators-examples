import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AcceptQualificationRequestResponseSchema,
  AcceptQualificationRequestRequestSchema,
  ServiceFaultSchema,
  RequestErrorSchema,
} from '../components'

export const xAmzTargetMTurkRequesterServiceV20170117AcceptQualificationRequestHandler =
  new Hono().post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.AcceptQualificationRequest',
    describeRoute({
      operationId: 'AcceptQualificationRequest',
      description:
        "<p> The <code>AcceptQualificationRequest</code> operation approves a Worker's request for a Qualification. </p> <p> Only the owner of the Qualification type can grant a Qualification request for that type. </p> <p> A successful request for the <code>AcceptQualificationRequest</code> operation returns with no errors and an empty body. </p>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(AcceptQualificationRequestResponseSchema) },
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
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('MTurkRequesterServiceV20170117.AcceptQualificationRequest'),
      }),
    ),
    validator('json', AcceptQualificationRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
