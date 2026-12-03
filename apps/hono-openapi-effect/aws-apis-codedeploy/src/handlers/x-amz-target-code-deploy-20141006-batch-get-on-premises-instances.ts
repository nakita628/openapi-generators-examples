import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BatchGetOnPremisesInstancesOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InstanceNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InstanceNameRequiredExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidInstanceNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInstanceNameExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'BatchLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BatchLimitExceededExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('CodeDeploy_20141006.BatchGetOnPremisesInstances'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(BatchGetOnPremisesInstancesInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
