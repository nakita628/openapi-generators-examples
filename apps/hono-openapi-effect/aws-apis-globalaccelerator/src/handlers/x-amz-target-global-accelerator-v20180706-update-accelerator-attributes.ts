import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  AccessDeniedExceptionSchema,
  AcceleratorNotFoundExceptionSchema,
  UpdateAcceleratorAttributesResponseSchema,
  UpdateAcceleratorAttributesRequestSchema,
} from '../components'

export const xAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorAttributesHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAcceleratorAttributes',
    describeRoute({
      operationId: 'UpdateAcceleratorAttributes',
      description: 'Update the attributes for an accelerator. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UpdateAcceleratorAttributesResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'AcceleratorNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AcceleratorNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServiceErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidArgumentException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidArgumentExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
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
          'x-amz-target': Schema.Literal('GlobalAccelerator_V20180706.UpdateAcceleratorAttributes'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateAcceleratorAttributesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
