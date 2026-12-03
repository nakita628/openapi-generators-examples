import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterValueExceptionSchema,
  ResourceInUseExceptionSchema,
  InsufficientPermissionsExceptionSchema,
  PutConformancePackResponseSchema,
  PutConformancePackRequestSchema,
  ConformancePackTemplateValidationExceptionSchema,
  MaxNumberOfConformancePacksExceededExceptionSchema,
} from '../components'

export const xAmzTargetStarlingDoveServicePutConformancePackHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutConformancePack',
  describeRoute({
    operationId: 'PutConformancePack',
    description:
      '<p>Creates or updates a conformance pack. A conformance pack is a collection of Config rules that can be easily deployed in an account and a region and across an organization. For information on how many conformance packs you can have per account, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/configlimits.html"> <b>Service Limits</b> </a> in the Config Developer Guide.</p> <p>This API creates a service-linked role <code>AWSServiceRoleForConfigConforms</code> in your account. The service-linked role is created only when the role does not exist in your account. </p> <note> <p>You must specify only one of the follow parameters: <code>TemplateS3Uri</code>, <code>TemplateBody</code> or <code>TemplateSSMDocumentDetails</code>.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PutConformancePackResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InsufficientPermissionsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InsufficientPermissionsExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ConformancePackTemplateValidationException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(ConformancePackTemplateValidationExceptionSchema),
            ),
          },
        },
      },
      '482': {
        description: 'ResourceInUseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceInUseExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidParameterValueException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'MaxNumberOfConformancePacksExceededException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(MaxNumberOfConformancePacksExceededExceptionSchema),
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
        'x-amz-target': Schema.Literal('StarlingDoveService.PutConformancePack'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(PutConformancePackRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
