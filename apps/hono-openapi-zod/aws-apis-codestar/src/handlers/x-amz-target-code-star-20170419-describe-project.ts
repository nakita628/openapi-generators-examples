import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ProjectNotFoundExceptionSchema,
  ValidationExceptionSchema,
  InvalidServiceRoleExceptionSchema,
  ProjectConfigurationExceptionSchema,
  ConcurrentModificationExceptionSchema,
  DescribeProjectResultSchema,
  DescribeProjectRequestSchema,
} from '../components'

export const xAmzTargetCodeStar20170419DescribeProjectHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.DescribeProject',
  describeRoute({
    operationId: 'DescribeProject',
    description: 'Describes a project and its resources.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeProjectResultSchema) } },
      },
      '480': {
        description: 'ProjectNotFoundException',
        content: { 'application/json': { schema: resolver(ProjectNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '482': {
        description: 'InvalidServiceRoleException',
        content: { 'application/json': { schema: resolver(InvalidServiceRoleExceptionSchema) } },
      },
      '483': {
        description: 'ProjectConfigurationException',
        content: { 'application/json': { schema: resolver(ProjectConfigurationExceptionSchema) } },
      },
      '484': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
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
      'x-amz-target': z.literal('CodeStar_20170419.DescribeProject'),
    }),
  ),
  validator('json', DescribeProjectRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
