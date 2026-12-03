import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InstanceNameRequiredExceptionSchema,
  InvalidInstanceNameExceptionSchema,
  BatchLimitExceededExceptionSchema,
  BatchGetOnPremisesInstancesOutputSchema,
  BatchGetOnPremisesInstancesInputSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006BatchGetOnPremisesInstancesHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.BatchGetOnPremisesInstances',
  describeRoute({
    operationId: 'BatchGetOnPremisesInstances',
    description:
      'Gets information about one or more on-premises instances. The maximum number of on-premises instances that can be returned is 25.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(BatchGetOnPremisesInstancesOutputSchema) },
        },
      },
      '480': {
        description: 'InstanceNameRequiredException',
        content: { 'application/json': { schema: resolver(InstanceNameRequiredExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInstanceNameException',
        content: { 'application/json': { schema: resolver(InvalidInstanceNameExceptionSchema) } },
      },
      '482': {
        description: 'BatchLimitExceededException',
        content: { 'application/json': { schema: resolver(BatchLimitExceededExceptionSchema) } },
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
      'x-amz-target': v.literal('CodeDeploy_20141006.BatchGetOnPremisesInstances'),
    }),
  ),
  validator('json', BatchGetOnPremisesInstancesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
