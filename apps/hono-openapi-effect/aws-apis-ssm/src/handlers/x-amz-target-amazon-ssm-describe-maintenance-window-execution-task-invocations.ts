import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  DoesNotExistExceptionSchema,
  DescribeMaintenanceWindowExecutionTaskInvocationsResultSchema,
  DescribeMaintenanceWindowExecutionTaskInvocationsRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribeMaintenanceWindowExecutionTaskInvocationsHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations',
    describeRoute({
      operationId: 'DescribeMaintenanceWindowExecutionTaskInvocations',
      description:
        'Retrieves the individual task executions (one per target) for a particular task run as part of a maintenance window execution.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  DescribeMaintenanceWindowExecutionTaskInvocationsResultSchema,
                ),
              ),
            },
          },
        },
        '480': {
          description: 'DoesNotExistException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DoesNotExistExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InternalServerError',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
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
            'AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations',
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(DescribeMaintenanceWindowExecutionTaskInvocationsRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
