import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UninitializedAccountExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  DescribeLaunchConfigurationTemplatesResponseSchema,
  LaunchConfigurationTemplateIDSchema,
} from '../components'

export const describeLaunchConfigurationTemplatesHandler = new Hono().post(
  '/DescribeLaunchConfigurationTemplates',
  describeRoute({
    operationId: 'DescribeLaunchConfigurationTemplates',
    description:
      'Lists all Launch Configuration Templates, filtered by Launch Configuration Template IDs',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(DescribeLaunchConfigurationTemplatesResponseSchema),
          },
        },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: { 'application/json': { schema: resolver(UninitializedAccountExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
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
  validator(
    'json',
    z.object({
      launchConfigurationTemplateIDs: z
        .array(LaunchConfigurationTemplateIDSchema)
        .min(0)
        .max(200)
        .meta({
          description:
            'Request to filter Launch Configuration Templates list by Launch Configuration Template ID.',
        })
        .exactOptional(),
      maxResults: z
        .int()
        .min(1)
        .max(1000)
        .meta({
          description: 'Maximum results to be returned in DescribeLaunchConfigurationTemplates.',
        })
        .exactOptional(),
      nextToken: z
        .string()
        .min(0)
        .max(2048)
        .meta({
          description: 'Next pagination token returned from DescribeLaunchConfigurationTemplates.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
