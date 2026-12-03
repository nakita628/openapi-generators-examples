import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  UpdateCapacityReservationOutputSchema,
  UpdateCapacityReservationInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaUpdateCapacityReservationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.UpdateCapacityReservation',
  describeRoute({
    operationId: 'UpdateCapacityReservation',
    description:
      'Updates the number of requested data processing units for the capacity reservation with the specified name.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateCapacityReservationOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRequestExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InternalServerException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AmazonAthena.UpdateCapacityReservation'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateCapacityReservationInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
