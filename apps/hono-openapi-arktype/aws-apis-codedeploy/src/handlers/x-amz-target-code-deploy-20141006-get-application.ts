import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ApplicationDoesNotExistExceptionSchema,
  ApplicationNameRequiredExceptionSchema,
  InvalidApplicationNameExceptionSchema,
  GetApplicationOutputSchema,
  GetApplicationInputSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006GetApplicationHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.GetApplication',
  describeRoute({
    operationId: 'GetApplication',
    description: 'Gets information about an application.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetApplicationOutputSchema) } },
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
        description: 'ApplicationDoesNotExistException',
        content: {
          'application/json': { schema: resolver(ApplicationDoesNotExistExceptionSchema) },
        },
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
      'x-amz-target': "'CodeDeploy_20141006.GetApplication'",
    }),
  ),
  validator('json', GetApplicationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
