import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  TooManyUpdatesSchema,
  InvalidInstanceIdSchema,
  InvalidDocumentSchema,
  AssociationDoesNotExistSchema,
  UpdateAssociationStatusResultSchema,
  UpdateAssociationStatusRequestSchema,
  StatusUnchangedSchema,
} from '../components'

export const xAmzTargetAmazonSsmUpdateAssociationStatusHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdateAssociationStatus',
  describeRoute({
    operationId: 'UpdateAssociationStatus',
    description:
      '<p>Updates the status of the Amazon Web Services Systems Manager document (SSM document) associated with the specified managed node.</p> <p> <code>UpdateAssociationStatus</code> is primarily used by the Amazon Web Services Systems Manager Agent (SSM Agent) to report status updates about your associations and is only used for associations created with the <code>InstanceId</code> legacy parameter.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateAssociationStatusResultSchema)),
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
        description: 'InvalidInstanceId',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInstanceIdSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidDocument',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidDocumentSchema)),
          },
        },
      },
      '483': {
        description: 'AssociationDoesNotExist',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AssociationDoesNotExistSchema)),
          },
        },
      },
      '484': {
        description: 'StatusUnchanged',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StatusUnchangedSchema)),
          },
        },
      },
      '485': {
        description: 'TooManyUpdates',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(TooManyUpdatesSchema)) },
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
        'x-amz-target': Schema.Literal('AmazonSSM.UpdateAssociationStatus'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateAssociationStatusRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
