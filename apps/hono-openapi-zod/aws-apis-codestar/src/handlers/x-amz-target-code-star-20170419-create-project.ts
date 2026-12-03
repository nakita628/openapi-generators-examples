import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  LimitExceededExceptionSchema,
  ValidationExceptionSchema,
  InvalidServiceRoleExceptionSchema,
  ProjectConfigurationExceptionSchema,
  ConcurrentModificationExceptionSchema,
  CreateProjectResultSchema,
  CreateProjectRequestSchema,
  ProjectAlreadyExistsExceptionSchema,
  ProjectCreationFailedExceptionSchema,
} from '../components'

export const xAmzTargetCodeStar20170419CreateProjectHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.CreateProject',
  describeRoute({
    operationId: 'CreateProject',
    description:
      'Creates a project, including project resources. This action creates a project based on a submitted project request. A set of source code files and a toolchain template file can be included with the project request. If these are not provided, an empty project is created.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateProjectResultSchema) } },
      },
      '480': {
        description: 'ProjectAlreadyExistsException',
        content: { 'application/json': { schema: resolver(ProjectAlreadyExistsExceptionSchema) } },
      },
      '481': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '482': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '483': {
        description: 'ProjectCreationFailedException',
        content: { 'application/json': { schema: resolver(ProjectCreationFailedExceptionSchema) } },
      },
      '484': {
        description: 'InvalidServiceRoleException',
        content: { 'application/json': { schema: resolver(InvalidServiceRoleExceptionSchema) } },
      },
      '485': {
        description: 'ProjectConfigurationException',
        content: { 'application/json': { schema: resolver(ProjectConfigurationExceptionSchema) } },
      },
      '486': {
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
      'x-amz-target': z.literal('CodeStar_20170419.CreateProject'),
    }),
  ),
  validator('json', CreateProjectRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
