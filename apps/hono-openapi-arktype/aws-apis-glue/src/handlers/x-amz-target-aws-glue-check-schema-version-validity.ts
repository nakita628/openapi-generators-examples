import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  AccessDeniedExceptionSchema,
  CheckSchemaVersionValidityResponseSchema,
  CheckSchemaVersionValidityInputSchema,
} from '../components'

export const xAmzTargetAwsGlueCheckSchemaVersionValidityHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CheckSchemaVersionValidity',
  describeRoute({
    operationId: 'CheckSchemaVersionValidity',
    description:
      'Validates the supplied schema. This call has no side effects, it simply validates using the supplied schema using <code>DataFormat</code> as the format. Since it does not take a schema set name, no compatibility checks are performed.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CheckSchemaVersionValidityResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '482': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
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
      'x-amz-target': "'AWSGlue.CheckSchemaVersionValidity'",
    }),
  ),
  validator('json', CheckSchemaVersionValidityInputSchema),
  (c) => { throw new Error('Not implemented') },
)
