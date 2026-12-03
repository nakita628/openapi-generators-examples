import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputSchema,
  GetOperationResponseSchema,
  GetOperationRequestSchema,
  OperationNotFoundSchema,
} from '../components'

export const xAmzTargetRoute53AutoNamingV20170314GetOperationHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.GetOperation',
  describeRoute({
    operationId: 'GetOperation',
    description:
      '<p>Gets information about any operation that returns an operation ID in the response, such as a <code>CreateService</code> request.</p> <note> <p>To get a list of operations that match specified criteria, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_ListOperations.html">ListOperations</a>.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetOperationResponseSchema) } },
      },
      '480': {
        description: 'InvalidInput',
        content: { 'application/json': { schema: resolver(InvalidInputSchema) } },
      },
      '481': {
        description: 'OperationNotFound',
        content: { 'application/json': { schema: resolver(OperationNotFoundSchema) } },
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
      'x-amz-target': v.literal('Route53AutoNaming_v20170314.GetOperation'),
    }),
  ),
  validator('json', GetOperationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
