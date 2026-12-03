import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ApplicationDoesNotExistExceptionSchema,
  ApplicationNameRequiredExceptionSchema,
  InvalidApplicationNameExceptionSchema,
  ApplicationAlreadyExistsExceptionSchema,
  UpdateApplicationInputSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006UpdateApplicationHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.UpdateApplication',
  describeRoute({
    operationId: 'UpdateApplication',
    description: 'Changes the name of an application.',
    responses: {
      '200': { description: 'Success' },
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
        description: 'ApplicationDoesNotExistException',
        content: {
          'application/json': { schema: resolver(ApplicationDoesNotExistExceptionSchema) },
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
      'x-amz-target': z.literal('CodeDeploy_20141006.UpdateApplication'),
    }),
  ),
  validator('json', UpdateApplicationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
