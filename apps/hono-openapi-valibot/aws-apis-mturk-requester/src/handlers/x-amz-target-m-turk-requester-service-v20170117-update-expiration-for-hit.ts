import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ServiceFaultSchema,
  RequestErrorSchema,
  UpdateExpirationForHITResponseSchema,
  UpdateExpirationForHITRequestSchema,
} from '../components'

export const xAmzTargetMTurkRequesterServiceV20170117UpdateExpirationForHitHandler =
  new Hono().post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateExpirationForHIT',
    describeRoute({
      operationId: 'UpdateExpirationForHIT',
      description:
        ' The <code>UpdateExpirationForHIT</code> operation allows you update the expiration time of a HIT. If you update it to a time in the past, the HIT will be immediately expired. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateExpirationForHITResponseSchema) },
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
        'x-amz-target': v.literal('MTurkRequesterServiceV20170117.UpdateExpirationForHIT'),
      }),
    ),
    validator('json', UpdateExpirationForHITRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
