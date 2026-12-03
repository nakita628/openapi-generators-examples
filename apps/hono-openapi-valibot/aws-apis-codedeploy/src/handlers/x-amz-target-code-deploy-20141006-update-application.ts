import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('CodeDeploy_20141006.UpdateApplication'),
    }),
  ),
  validator('json', UpdateApplicationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
