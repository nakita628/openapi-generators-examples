import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.CreateApplication'",
    }),
  ),
  validator('json', CreateApplicationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
