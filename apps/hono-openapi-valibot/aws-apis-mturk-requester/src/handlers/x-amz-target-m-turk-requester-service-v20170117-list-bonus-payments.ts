import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ServiceFaultSchema,
  RequestErrorSchema,
  ListBonusPaymentsResponseSchema,
  ListBonusPaymentsRequestSchema,
} from '../components'

export const xAmzTargetMTurkRequesterServiceV20170117ListBonusPaymentsHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListBonusPayments',
  describeRoute({
    operationId: 'ListBonusPayments',
    description:
      ' The <code>ListBonusPayments</code> operation retrieves the amounts of bonuses you have paid to Workers for a given HIT or assignment. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListBonusPaymentsResponseSchema) } },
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
      'x-amz-target': v.literal('MTurkRequesterServiceV20170117.ListBonusPayments'),
    }),
  ),
  validator('json', ListBonusPaymentsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
