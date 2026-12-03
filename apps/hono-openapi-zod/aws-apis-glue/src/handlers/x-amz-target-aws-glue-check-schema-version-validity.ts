import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSGlue.CheckSchemaVersionValidity'),
    }),
  ),
  validator('json', CheckSchemaVersionValidityInputSchema),
  (c) => { throw new Error('Not implemented') },
)
