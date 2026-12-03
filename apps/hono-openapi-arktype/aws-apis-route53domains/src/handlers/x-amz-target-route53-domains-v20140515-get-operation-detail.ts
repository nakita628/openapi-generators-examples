import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputSchema,
  GetOperationDetailResponseSchema,
  GetOperationDetailRequestSchema,
} from '../components'

export const xAmzTargetRoute53DomainsV20140515GetOperationDetailHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.GetOperationDetail',
  describeRoute({
    operationId: 'GetOperationDetail',
    description: 'This operation returns the current status of an operation that is not completed.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetOperationDetailResponseSchema) } },
      },
      '480': {
        description: 'InvalidInput',
        content: { 'application/json': { schema: resolver(InvalidInputSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Domains_v20140515.GetOperationDetail'",
    }),
  ),
  validator('json', GetOperationDetailRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
