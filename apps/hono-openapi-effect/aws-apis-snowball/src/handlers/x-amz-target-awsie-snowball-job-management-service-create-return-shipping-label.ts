import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidJobStateExceptionSchema,
  InvalidResourceExceptionSchema,
  InvalidInputCombinationExceptionSchema,
  CreateReturnShippingLabelResultSchema,
  CreateReturnShippingLabelRequestSchema,
  ConflictExceptionSchema,
  ReturnShippingLabelAlreadyExistsExceptionSchema,
} from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceCreateReturnShippingLabelHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateReturnShippingLabel',
    describeRoute({
      operationId: 'CreateReturnShippingLabel',
      description:
        'Creates a shipping label that will be used to return the Snow device to Amazon Web Services.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateReturnShippingLabelResultSchema)),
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
        '482': {
          description: 'InvalidInputCombinationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidInputCombinationExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConflictExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ReturnShippingLabelAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ReturnShippingLabelAlreadyExistsExceptionSchema),
              ),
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
            'AWSIESnowballJobManagementService.CreateReturnShippingLabel',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateReturnShippingLabelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
