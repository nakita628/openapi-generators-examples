import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputSchema,
  DuplicateRequestSchema,
  NamespaceNotFoundSchema,
  ResourceInUseSchema,
  UpdatePublicDnsNamespaceResponseSchema,
  UpdatePublicDnsNamespaceRequestSchema,
} from '../components'

export const xAmzTargetRoute53AutoNamingV20170314UpdatePublicDnsNamespaceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePublicDnsNamespace',
  describeRoute({
    operationId: 'UpdatePublicDnsNamespace',
    description: 'Updates a public DNS namespace.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(UpdatePublicDnsNamespaceResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidInput',
        content: { 'application/json': { schema: resolver(InvalidInputSchema) } },
      },
      '481': {
        description: 'NamespaceNotFound',
        content: { 'application/json': { schema: resolver(NamespaceNotFoundSchema) } },
      },
      '482': {
        description: 'ResourceInUse',
        content: { 'application/json': { schema: resolver(ResourceInUseSchema) } },
      },
      '483': {
        description: 'DuplicateRequest',
        content: { 'application/json': { schema: resolver(DuplicateRequestSchema) } },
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
      'x-amz-target': v.literal('Route53AutoNaming_v20170314.UpdatePublicDnsNamespace'),
    }),
  ),
  validator('json', UpdatePublicDnsNamespaceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
