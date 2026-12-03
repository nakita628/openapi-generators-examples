import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ServiceFaultSchema,
  RequestErrorSchema,
  UpdateHITTypeOfHITResponseSchema,
  UpdateHITTypeOfHITRequestSchema,
} from '../components'

export const xAmzTargetMTurkRequesterServiceV20170117UpdateHitTypeOfHitHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT',
  describeRoute({
    operationId: 'UpdateHITTypeOfHIT',
    description:
      ' The <code>UpdateHITTypeOfHIT</code> operation allows you to change the HITType properties of a HIT. This operation disassociates the HIT from its old HITType properties and associates it with the new HITType properties. The HIT takes on the properties of the new HITType in place of the old ones. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateHITTypeOfHITResponseSchema) } },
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
      'x-amz-target': v.literal('MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT'),
    }),
  ),
  validator('json', UpdateHITTypeOfHITRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
