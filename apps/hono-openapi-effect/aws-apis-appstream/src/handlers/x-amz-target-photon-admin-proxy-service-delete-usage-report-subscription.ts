import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundExceptionSchema,
  InvalidAccountStatusExceptionSchema,
  DeleteUsageReportSubscriptionResultSchema,
  DeleteUsageReportSubscriptionRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceDeleteUsageReportSubscriptionHandler =
  new Hono().post(
    '/#X-Amz-Target=PhotonAdminProxyService.DeleteUsageReportSubscription',
    describeRoute({
      operationId: 'DeleteUsageReportSubscription',
      description: 'Disables usage report generation.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DeleteUsageReportSubscriptionResultSchema),
              ),
            },
          },
        },
        '480': {
          description: 'InvalidAccountStatusException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidAccountStatusExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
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
          'x-amz-target': Schema.Literal('PhotonAdminProxyService.DeleteUsageReportSubscription'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DeleteUsageReportSubscriptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
