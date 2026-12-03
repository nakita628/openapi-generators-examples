import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSGlue.CheckSchemaVersionValidity'),
    }),
  ),
  validator('json', CheckSchemaVersionValidityInputSchema),
  (c) => { throw new Error('Not implemented') },
)
