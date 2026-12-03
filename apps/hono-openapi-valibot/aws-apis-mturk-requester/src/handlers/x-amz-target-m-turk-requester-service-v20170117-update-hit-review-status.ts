import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ServiceFaultSchema,
  RequestErrorSchema,
  UpdateHITReviewStatusResponseSchema,
  UpdateHITReviewStatusRequestSchema,
} from '../components'

export const xAmzTargetMTurkRequesterServiceV20170117UpdateHitReviewStatusHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITReviewStatus',
  describeRoute({
    operationId: 'UpdateHITReviewStatus',
    description:
      ' The <code>UpdateHITReviewStatus</code> operation updates the status of a HIT. If the status is Reviewable, this operation can update the status to Reviewing, or it can revert a Reviewing HIT back to the Reviewable status. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateHITReviewStatusResponseSchema) } },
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
      'x-amz-target': v.literal('MTurkRequesterServiceV20170117.UpdateHITReviewStatus'),
    }),
  ),
  validator('json', UpdateHITReviewStatusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
