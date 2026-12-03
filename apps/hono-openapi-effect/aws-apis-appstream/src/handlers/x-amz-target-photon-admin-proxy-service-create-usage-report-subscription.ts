import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  LimitExceededExceptionSchema,
  InvalidAccountStatusExceptionSchema,
  InvalidRoleExceptionSchema,
  CreateUsageReportSubscriptionResultSchema,
  CreateUsageReportSubscriptionRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceCreateUsageReportSubscriptionHandler =
  new Hono().post(
    '/#X-Amz-Target=PhotonAdminProxyService.CreateUsageReportSubscription',
    describeRoute({
      operationId: 'CreateUsageReportSubscription',
      description: 'Creates a usage report subscription. Usage reports are generated daily.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CreateUsageReportSubscriptionResultSchema),
              ),
            },
          },
        },
        '480': {
          description: 'InvalidRoleException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidRoleExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidAccountStatusException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidAccountStatusExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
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
          'x-amz-target': Schema.Literal('PhotonAdminProxyService.CreateUsageReportSubscription'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateUsageReportSubscriptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
