import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterCombinationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  BatchDisassociateUserStackResultSchema,
  BatchDisassociateUserStackRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceBatchDisassociateUserStackHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.BatchDisassociateUserStack',
  describeRoute({
    operationId: 'BatchDisassociateUserStack',
    description: 'Disassociates the specified users from the specified stacks.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BatchDisassociateUserStackResultSchema)),
          },
        },
      },
      '480': {
        description: 'OperationNotPermittedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidParameterCombinationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterCombinationExceptionSchema)),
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
        'x-amz-target': Schema.Literal('PhotonAdminProxyService.BatchDisassociateUserStack'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(BatchDisassociateUserStackRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
