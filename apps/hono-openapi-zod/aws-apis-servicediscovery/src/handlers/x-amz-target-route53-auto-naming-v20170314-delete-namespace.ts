import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputSchema,
  DuplicateRequestSchema,
  NamespaceNotFoundSchema,
  DeleteNamespaceResponseSchema,
  DeleteNamespaceRequestSchema,
  ResourceInUseSchema,
} from '../components'

export const xAmzTargetRoute53AutoNamingV20170314DeleteNamespaceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.DeleteNamespace',
  describeRoute({
    operationId: 'DeleteNamespace',
    description:
      'Deletes a namespace from the current account. If the namespace still contains one or more services, the request fails.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteNamespaceResponseSchema) } },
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Route53AutoNaming_v20170314.DeleteNamespace'),
    }),
  ),
  validator('json', DeleteNamespaceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
