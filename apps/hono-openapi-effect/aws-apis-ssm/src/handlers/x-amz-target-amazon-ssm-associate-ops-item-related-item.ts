import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  AssociateOpsItemRelatedItemResponseSchema,
  AssociateOpsItemRelatedItemRequestSchema,
  OpsItemNotFoundExceptionSchema,
  OpsItemLimitExceededExceptionSchema,
  OpsItemInvalidParameterExceptionSchema,
  OpsItemRelatedItemAlreadyExistsExceptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmAssociateOpsItemRelatedItemHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.AssociateOpsItemRelatedItem',
  describeRoute({
    operationId: 'AssociateOpsItemRelatedItem',
    description:
      'Associates a related item to a Systems Manager OpsCenter OpsItem. For example, you can associate an Incident Manager incident or analysis with an OpsItem. Incident Manager and OpsCenter are capabilities of Amazon Web Services Systems Manager.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AssociateOpsItemRelatedItemResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
          },
        },
      },
      '481': {
        description: 'OpsItemNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OpsItemNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'OpsItemLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OpsItemLimitExceededExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'OpsItemInvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OpsItemInvalidParameterExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'OpsItemRelatedItemAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(OpsItemRelatedItemAlreadyExistsExceptionSchema),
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
        'x-amz-target': Schema.Literal('AmazonSSM.AssociateOpsItemRelatedItem'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(AssociateOpsItemRelatedItemRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
