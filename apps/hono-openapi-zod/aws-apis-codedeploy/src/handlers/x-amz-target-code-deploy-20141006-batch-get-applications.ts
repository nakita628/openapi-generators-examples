import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ApplicationDoesNotExistExceptionSchema,
  ApplicationNameRequiredExceptionSchema,
  InvalidApplicationNameExceptionSchema,
  BatchLimitExceededExceptionSchema,
  BatchGetApplicationsOutputSchema,
  BatchGetApplicationsInputSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006BatchGetApplicationsHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.BatchGetApplications',
  describeRoute({
    operationId: 'BatchGetApplications',
    description:
      'Gets information about one or more applications. The maximum number of applications that can be returned is 100.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(BatchGetApplicationsOutputSchema) } },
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
      '483': {
        description: 'BatchLimitExceededException',
        content: { 'application/json': { schema: resolver(BatchLimitExceededExceptionSchema) } },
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
      'x-amz-target': z.literal('CodeDeploy_20141006.BatchGetApplications'),
    }),
  ),
  validator('json', BatchGetApplicationsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
