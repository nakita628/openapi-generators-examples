import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ApplicationNameRequiredExceptionSchema,
  InvalidApplicationNameExceptionSchema,
  InvalidRoleExceptionSchema,
  DeleteApplicationInputSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006DeleteApplicationHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.DeleteApplication',
  describeRoute({
    operationId: 'DeleteApplication',
    description: 'Deletes an application.',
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
        description: 'InvalidRoleException',
        content: { 'application/json': { schema: resolver(InvalidRoleExceptionSchema) } },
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
      'x-amz-target': z.literal('CodeDeploy_20141006.DeleteApplication'),
    }),
  ),
  validator('json', DeleteApplicationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
