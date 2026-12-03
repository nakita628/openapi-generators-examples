import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  TooManyUpdatesSchema,
  InvalidParametersSchema,
  InvalidDocumentSchema,
  InvalidDocumentVersionSchema,
  InvalidOutputLocationSchema,
  InvalidTargetSchema,
  InvalidScheduleSchema,
  InvalidTargetMapsSchema,
  AssociationDoesNotExistSchema,
  InvalidAssociationVersionSchema,
  UpdateAssociationResultSchema,
  UpdateAssociationRequestSchema,
  InvalidUpdateSchema,
  AssociationVersionLimitExceededSchema,
} from '../components'

export const xAmzTargetAmazonSsmUpdateAssociationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdateAssociation',
  describeRoute({
    operationId: 'UpdateAssociation',
    description:
      "<p>Updates an association. You can update the association name and version, the document version, schedule, parameters, and Amazon Simple Storage Service (Amazon S3) output. When you call <code>UpdateAssociation</code>, the system removes all optional parameters from the request and overwrites the association with null values for those parameters. This is by design. You must specify all optional parameters in the call, even if you are not changing the parameters. This includes the <code>Name</code> parameter. Before calling this API action, we recommend that you call the <a>DescribeAssociation</a> API operation and make a note of all optional parameters required for your <code>UpdateAssociation</code> call.</p> <p>In order to call this API operation, a user, group, or role must be granted permission to call the <a>DescribeAssociation</a> API operation. If you don't have permission to call <code>DescribeAssociation</code>, then you receive the following error: <code>An error occurred (AccessDeniedException) when calling the UpdateAssociation operation: User: &lt;user_arn&gt; isn't authorized to perform: ssm:DescribeAssociation on resource: &lt;resource_arn&gt;</code> </p> <important> <p>When you update an association, the association immediately runs against the specified targets. You can add the <code>ApplyOnlyAtCronInterval</code> parameter to run the association during the next schedule run.</p> </important>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateAssociationResultSchema)),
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
        description: 'InvalidSchedule',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidScheduleSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidParameters',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParametersSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidOutputLocation',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidOutputLocationSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidDocumentVersion',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidDocumentVersionSchema)),
          },
        },
      },
      '485': {
        description: 'AssociationDoesNotExist',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AssociationDoesNotExistSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidUpdate',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidUpdateSchema)) },
        },
      },
      '487': {
        description: 'TooManyUpdates',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(TooManyUpdatesSchema)) },
        },
      },
      '488': {
        description: 'InvalidDocument',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidDocumentSchema)),
          },
        },
      },
      '489': {
        description: 'InvalidTarget',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidTargetSchema)) },
        },
      },
      '490': {
        description: 'InvalidAssociationVersion',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidAssociationVersionSchema)),
          },
        },
      },
      '491': {
        description: 'AssociationVersionLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AssociationVersionLimitExceededSchema)),
          },
        },
      },
      '492': {
        description: 'InvalidTargetMaps',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidTargetMapsSchema)),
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
        'x-amz-target': Schema.Literal('AmazonSSM.UpdateAssociation'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateAssociationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
