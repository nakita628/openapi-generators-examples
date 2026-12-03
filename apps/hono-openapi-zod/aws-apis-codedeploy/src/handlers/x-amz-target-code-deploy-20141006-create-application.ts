import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ApplicationNameRequiredExceptionSchema,
  InvalidApplicationNameExceptionSchema,
  InvalidComputePlatformExceptionSchema,
  CreateApplicationOutputSchema,
  CreateApplicationInputSchema,
  ApplicationAlreadyExistsExceptionSchema,
  ApplicationLimitExceededExceptionSchema,
  InvalidTagsToAddExceptionSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006CreateApplicationHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.CreateApplication',
  describeRoute({
    operationId: 'CreateApplication',
    description: 'Creates an application.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateApplicationOutputSchema) } },
      },
      '480': {
        description: 'ApplicationNameRequiredException',
        content: {
          'application/json': { schema: resolver(ApplicationNameRequiredExceptionSchema) },
        },
      },
      '481': {
        description: 'InvalidApplicationNameException',
        content: {
          'application/json': { schema: resolver(InvalidApplicationNameExceptionSchema) },
        },
      },
      '482': {
        description: 'ApplicationAlreadyExistsException',
        content: {
          'application/json': { schema: resolver(ApplicationAlreadyExistsExceptionSchema) },
        },
      },
      '483': {
        description: 'ApplicationLimitExceededException',
        content: {
          'application/json': { schema: resolver(ApplicationLimitExceededExceptionSchema) },
        },
      },
      '484': {
        description: 'InvalidComputePlatformException',
        content: {
          'application/json': { schema: resolver(InvalidComputePlatformExceptionSchema) },
        },
      },
      '485': {
        description: 'InvalidTagsToAddException',
        content: { 'application/json': { schema: resolver(InvalidTagsToAddExceptionSchema) } },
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
      'x-amz-target': z.literal('CodeDeploy_20141006.CreateApplication'),
    }),
  ),
  validator('json', CreateApplicationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
