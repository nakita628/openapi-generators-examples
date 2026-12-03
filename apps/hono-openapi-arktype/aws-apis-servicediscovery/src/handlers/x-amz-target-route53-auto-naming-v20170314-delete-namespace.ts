import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53AutoNaming_v20170314.DeleteNamespace'",
    }),
  ),
  validator('json', DeleteNamespaceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
