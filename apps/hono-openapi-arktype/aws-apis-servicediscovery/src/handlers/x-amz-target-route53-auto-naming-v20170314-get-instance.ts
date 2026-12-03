import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputSchema,
  ServiceNotFoundSchema,
  InstanceNotFoundSchema,
  GetInstanceResponseSchema,
  GetInstanceRequestSchema,
} from '../components'

export const xAmzTargetRoute53AutoNamingV20170314GetInstanceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.GetInstance',
  describeRoute({
    operationId: 'GetInstance',
    description: 'Gets information about a specified instance.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetInstanceResponseSchema) } },
      },
      '480': {
        description: 'InstanceNotFound',
        content: { 'application/json': { schema: resolver(InstanceNotFoundSchema) } },
      },
      '481': {
        description: 'InvalidInput',
        content: { 'application/json': { schema: resolver(InvalidInputSchema) } },
      },
      '482': {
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
      'x-amz-target': "'Route53AutoNaming_v20170314.GetInstance'",
    }),
  ),
  validator('json', GetInstanceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
