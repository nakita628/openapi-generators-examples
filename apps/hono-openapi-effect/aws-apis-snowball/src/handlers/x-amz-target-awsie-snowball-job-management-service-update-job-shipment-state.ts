import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidJobStateExceptionSchema,
  InvalidResourceExceptionSchema,
  UpdateJobShipmentStateResultSchema,
  UpdateJobShipmentStateRequestSchema,
} from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceUpdateJobShipmentStateHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJobShipmentState',
    describeRoute({
      operationId: 'UpdateJobShipmentState',
      description: 'Updates the state when a shipment state changes to a different state.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateJobShipmentStateResultSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidResourceException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidResourceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidJobStateException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidJobStateExceptionSchema)),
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
            'AWSIESnowballJobManagementService.UpdateJobShipmentState',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateJobShipmentStateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
