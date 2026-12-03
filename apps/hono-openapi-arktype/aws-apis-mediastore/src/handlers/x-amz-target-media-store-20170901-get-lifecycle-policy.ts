import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ContainerInUseExceptionSchema,
  InternalServerErrorSchema,
  ContainerNotFoundExceptionSchema,
  PolicyNotFoundExceptionSchema,
  GetLifecyclePolicyOutputSchema,
  GetLifecyclePolicyInputSchema,
} from '../components'

export const xAmzTargetMediaStore20170901GetLifecyclePolicyHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.GetLifecyclePolicy',
  describeRoute({
    operationId: 'GetLifecyclePolicy',
    description: 'Retrieves the object lifecycle policy that is assigned to a container.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetLifecyclePolicyOutputSchema) } },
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MediaStore_20170901.GetLifecyclePolicy'",
    }),
  ),
  validator('json', GetLifecyclePolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
