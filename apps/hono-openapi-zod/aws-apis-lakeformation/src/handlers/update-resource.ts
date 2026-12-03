import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EntityNotFoundExceptionSchema,
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  UpdateResourceResponseSchema,
} from '../components'

export const updateResourceHandler = new Hono().post(
  '/UpdateResource',
  describeRoute({
    operationId: 'UpdateResource',
    description:
      'Updates the data access role used for vending access to the given (registered) resource in Lake Formation. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateResourceResponseSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '482': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
      '483': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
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
    }),
  ),
  validator(
    'json',
    z.object({
      RoleArn: z
        .string()
        .regex(/arn:aws:iam::[0-9]*:role\/.*/)
        .meta({
          description: 'The new role to use for the given resource registered in Lake Formation.',
        }),
      ResourceArn: z.string().meta({ description: 'The resource ARN.' }),
      WithFederation: z
        .boolean()
        .meta({ description: 'Whether or not the resource is a federated resource.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
