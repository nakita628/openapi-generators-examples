import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputSchema,
  ServiceNotFoundSchema,
  GetServiceResponseSchema,
  GetServiceRequestSchema,
} from '../components'

export const xAmzTargetRoute53AutoNamingV20170314GetServiceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.GetService',
  describeRoute({
    operationId: 'GetService',
    description: 'Gets the settings for a specified service.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetServiceResponseSchema) } },
      },
      '480': {
        description: 'InvalidInput',
        content: { 'application/json': { schema: resolver(InvalidInputSchema) } },
      },
      '481': {
        description: 'ServiceNotFound',
        content: { 'application/json': { schema: resolver(ServiceNotFoundSchema) } },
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
      'x-amz-target': "'Route53AutoNaming_v20170314.GetService'",
    }),
  ),
  validator('json', GetServiceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
