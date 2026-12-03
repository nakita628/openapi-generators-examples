import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ServiceExceptionSchema,
  ClientExceptionSchema,
  ServiceUnavailableExceptionSchema,
  InvalidRequestExceptionSchema,
  ForbiddenExceptionSchema,
  CallRateLimitExceededExceptionSchema,
  ResourceDependencyExceptionSchema,
  DeleteInfrastructureConfigurationResponseSchema,
} from '../components'

export const deleteInfrastructureConfigurationInfrastructureConfigurationArnHandler =
  new Hono().delete(
    '/DeleteInfrastructureConfiguration#infrastructureConfigurationArn',
    describeRoute({
      operationId: 'DeleteInfrastructureConfiguration',
      description: 'Deletes an infrastructure configuration.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DeleteInfrastructureConfigurationResponseSchema),
            },
          },
        },
        '480': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '481': {
          description: 'ClientException',
          content: { 'application/json': { schema: resolver(ClientExceptionSchema) } },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '483': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '484': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '485': {
          description: 'CallRateLimitExceededException',
          content: {
            'application/json': { schema: resolver(CallRateLimitExceededExceptionSchema) },
          },
        },
        '486': {
          description: 'ResourceDependencyException',
          content: { 'application/json': { schema: resolver(ResourceDependencyExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        infrastructureConfigurationArn: z
          .string()
          .regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
          ),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
