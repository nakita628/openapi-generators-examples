import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DeleteRemediationExceptionsResponseSchema,
  DeleteRemediationExceptionsRequestSchema,
  NoSuchRemediationExceptionExceptionSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDeleteRemediationExceptionsHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteRemediationExceptions',
  describeRoute({
    operationId: 'DeleteRemediationExceptions',
    description:
      '<p>Deletes one or more remediation exceptions mentioned in the resource keys.</p> <note> <p>Config generates a remediation exception when a problem occurs executing a remediation action to a specific resource. Remediation exceptions blocks auto-remediation until the exception is cleared.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteRemediationExceptionsResponseSchema)),
          },
        },
      },
      '480': {
        description: 'NoSuchRemediationExceptionException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NoSuchRemediationExceptionExceptionSchema)),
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
        'x-amz-target': Schema.Literal('StarlingDoveService.DeleteRemediationExceptions'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteRemediationExceptionsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
