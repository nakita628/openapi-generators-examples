import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  InvalidInstanceIdSchema,
  InvalidParametersSchema,
  CreateAssociationResultSchema,
  CreateAssociationRequestSchema,
  AssociationAlreadyExistsSchema,
  AssociationLimitExceededSchema,
  InvalidDocumentSchema,
  InvalidDocumentVersionSchema,
  UnsupportedPlatformTypeSchema,
  InvalidOutputLocationSchema,
  InvalidTargetSchema,
  InvalidScheduleSchema,
  InvalidTargetMapsSchema,
  InvalidTagSchema,
} from '../components'

export const xAmzTargetAmazonSsmCreateAssociationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.CreateAssociation',
  describeRoute({
    operationId: 'CreateAssociation',
    description:
      "A State Manager association defines the state that you want to maintain on your managed nodes. For example, an association can specify that anti-virus software must be installed and running on your managed nodes, or that certain ports must be closed. For static targets, the association specifies a schedule for when the configuration is reapplied. For dynamic targets, such as an Amazon Web Services resource group or an Amazon Web Services autoscaling group, State Manager, a capability of Amazon Web Services Systems Manager applies the configuration when new managed nodes are added to the group. The association also specifies actions to take when applying the configuration. For example, an association for anti-virus software might run once a day. If the software isn't installed, then State Manager installs it. If the software is installed, but the service isn't running, then the association might instruct State Manager to start the service. ",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateAssociationResultSchema)),
          },
        },
      },
      '480': {
        description: 'AssociationAlreadyExists',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AssociationAlreadyExistsSchema)),
          },
        },
      },
      '481': {
        description: 'AssociationLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AssociationLimitExceededSchema)),
          },
        },
      },
      '482': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidDocument',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidDocumentSchema)),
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
        description: 'InvalidInstanceId',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInstanceIdSchema)),
          },
        },
      },
      '486': {
        description: 'UnsupportedPlatformType',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnsupportedPlatformTypeSchema)),
          },
        },
      },
      '487': {
        description: 'InvalidOutputLocation',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidOutputLocationSchema)),
          },
        },
      },
      '488': {
        description: 'InvalidParameters',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParametersSchema)),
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
        description: 'InvalidSchedule',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidScheduleSchema)),
          },
        },
      },
      '491': {
        description: 'InvalidTargetMaps',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidTargetMapsSchema)),
          },
        },
      },
      '492': {
        description: 'InvalidTag',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidTagSchema)) },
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
        'x-amz-target': Schema.Literal('AmazonSSM.CreateAssociation'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateAssociationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
