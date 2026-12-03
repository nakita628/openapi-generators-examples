import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ContainerInUseExceptionSchema,
  InternalServerErrorSchema,
  ContainerNotFoundExceptionSchema,
  PolicyNotFoundExceptionSchema,
  DeleteLifecyclePolicyOutputSchema,
  DeleteLifecyclePolicyInputSchema,
} from '../components'

export const xAmzTargetMediaStore20170901DeleteLifecyclePolicyHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.DeleteLifecyclePolicy',
  describeRoute({
    operationId: 'DeleteLifecyclePolicy',
    description:
      'Removes an object lifecycle policy from a container. It takes up to 20 minutes for the change to take effect.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteLifecyclePolicyOutputSchema) } },
      },
      '480': {
        description: 'ContainerInUseException',
        content: { 'application/json': { schema: resolver(ContainerInUseExceptionSchema) } },
      },
      '481': {
        description: 'ContainerNotFoundException',
        content: { 'application/json': { schema: resolver(ContainerNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'PolicyNotFoundException',
        content: { 'application/json': { schema: resolver(PolicyNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': v.literal('MediaStore_20170901.DeleteLifecyclePolicy'),
    }),
  ),
  validator('json', DeleteLifecyclePolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
