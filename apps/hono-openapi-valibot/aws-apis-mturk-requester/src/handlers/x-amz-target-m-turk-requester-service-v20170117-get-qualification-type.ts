import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ServiceFaultSchema,
  RequestErrorSchema,
  GetQualificationTypeResponseSchema,
  GetQualificationTypeRequestSchema,
} from '../components'

export const xAmzTargetMTurkRequesterServiceV20170117GetQualificationTypeHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationType',
  describeRoute({
    operationId: 'GetQualificationType',
    description:
      ' The <code>GetQualificationType</code>operation retrieves information about a Qualification type using its ID. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetQualificationTypeResponseSchema) } },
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
      'x-amz-target': v.literal('MTurkRequesterServiceV20170117.GetQualificationType'),
    }),
  ),
  validator('json', GetQualificationTypeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
