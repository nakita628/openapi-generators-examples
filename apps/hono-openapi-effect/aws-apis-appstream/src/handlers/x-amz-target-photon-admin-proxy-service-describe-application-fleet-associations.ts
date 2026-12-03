import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterCombinationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  DescribeApplicationFleetAssociationsResultSchema,
  DescribeApplicationFleetAssociationsRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceDescribeApplicationFleetAssociationsHandler =
  new Hono().post(
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeApplicationFleetAssociations',
    describeRoute({
      operationId: 'DescribeApplicationFleetAssociations',
      description:
        'Retrieves a list that describes one or more application fleet associations. Either ApplicationArn or FleetName must be specified.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DescribeApplicationFleetAssociationsResultSchema),
              ),
            },
          },
        },
        '480': {
          description: 'InvalidParameterCombinationException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidParameterCombinationExceptionSchema),
              ),
            },
          },
        },
        '481': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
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
            'PhotonAdminProxyService.DescribeApplicationFleetAssociations',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DescribeApplicationFleetAssociationsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
