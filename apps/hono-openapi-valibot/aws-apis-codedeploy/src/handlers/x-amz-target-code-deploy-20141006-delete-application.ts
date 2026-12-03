import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('CodeDeploy_20141006.DeleteApplication'),
    }),
  ),
  validator('json', DeleteApplicationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
