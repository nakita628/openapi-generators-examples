import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('MTurkRequesterServiceV20170117.UpdateHITReviewStatus'),
    }),
  ),
  validator('json', UpdateHITReviewStatusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
