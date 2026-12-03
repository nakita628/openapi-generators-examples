import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundExceptionSchema,
  InvalidAccountStatusExceptionSchema,
  DescribeUsageReportSubscriptionsResultSchema,
  DescribeUsageReportSubscriptionsRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceDescribeUsageReportSubscriptionsHandler =
  new Hono().post(
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeUsageReportSubscriptions',
    describeRoute({
      operationId: 'DescribeUsageReportSubscriptions',
      description: 'Retrieves a list that describes one or more usage report subscriptions.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DescribeUsageReportSubscriptionsResultSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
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
          'x-amz-target': Schema.Literal(
            'PhotonAdminProxyService.DescribeUsageReportSubscriptions',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DescribeUsageReportSubscriptionsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
