import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputSchema,
  NamespaceNotFoundSchema,
  GetNamespaceResponseSchema,
  GetNamespaceRequestSchema,
} from '../components'

export const xAmzTargetRoute53AutoNamingV20170314GetNamespaceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.GetNamespace',
  describeRoute({
    operationId: 'GetNamespace',
    description: 'Gets information about a namespace.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetNamespaceResponseSchema) } },
      },
      '480': {
        description: 'InvalidInput',
        content: { 'application/json': { schema: resolver(InvalidInputSchema) } },
      },
      '481': {
        description: 'NamespaceNotFound',
        content: { 'application/json': { schema: resolver(NamespaceNotFoundSchema) } },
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
      'x-amz-target': v.literal('Route53AutoNaming_v20170314.GetNamespace'),
    }),
  ),
  validator('json', GetNamespaceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
