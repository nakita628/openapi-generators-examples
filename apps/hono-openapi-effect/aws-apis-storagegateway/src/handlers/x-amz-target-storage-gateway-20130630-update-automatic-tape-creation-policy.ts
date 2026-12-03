import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  UpdateAutomaticTapeCreationPolicyOutputSchema,
  UpdateAutomaticTapeCreationPolicyInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630UpdateAutomaticTapeCreationPolicyHandler =
  new Hono().post(
    '/#X-Amz-Target=StorageGateway_20130630.UpdateAutomaticTapeCreationPolicy',
    describeRoute({
      operationId: 'UpdateAutomaticTapeCreationPolicy',
      description:
        '<p>Updates the automatic tape creation policy of a gateway. Use this to update the policy with a new set of automatic tape creation rules. This is only supported for tape gateways.</p> <p>By default, there is no automatic tape creation policy.</p> <note> <p>A gateway can have only one automatic tape creation policy.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UpdateAutomaticTapeCreationPolicyOutputSchema),
              ),
            },
          },
        },
        '480': {
          description: 'InvalidGatewayRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidGatewayRequestExceptionSchema)),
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
            'StorageGateway_20130630.UpdateAutomaticTapeCreationPolicy',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateAutomaticTapeCreationPolicyInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
