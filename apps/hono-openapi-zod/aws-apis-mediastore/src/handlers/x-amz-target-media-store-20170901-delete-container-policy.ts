import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ContainerInUseExceptionSchema,
  InternalServerErrorSchema,
  ContainerNotFoundExceptionSchema,
  DeleteContainerPolicyOutputSchema,
  DeleteContainerPolicyInputSchema,
  PolicyNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetMediaStore20170901DeleteContainerPolicyHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.DeleteContainerPolicy',
  describeRoute({
    operationId: 'DeleteContainerPolicy',
    description: 'Deletes the access policy that is associated with the specified container.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteContainerPolicyOutputSchema) } },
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('MediaStore_20170901.DeleteContainerPolicy'),
    }),
  ),
  validator('json', DeleteContainerPolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
