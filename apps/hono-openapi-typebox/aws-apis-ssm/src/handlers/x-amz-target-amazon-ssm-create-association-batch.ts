import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InternalServerErrorSchema,
  InvalidInstanceIdSchema,
  DuplicateInstanceIdSchema,
  InvalidParametersSchema,
  AssociationLimitExceededSchema,
  InvalidDocumentSchema,
  InvalidDocumentVersionSchema,
  UnsupportedPlatformTypeSchema,
  InvalidOutputLocationSchema,
  InvalidTargetSchema,
  InvalidScheduleSchema,
  InvalidTargetMapsSchema,
  CreateAssociationBatchResultSchema,
  CreateAssociationBatchRequestSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const xAmzTargetAmazonSsmCreateAssociationBatchHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.CreateAssociationBatch',
  describeRoute({
    operationId: 'CreateAssociationBatch',
    description:
      '<p>Associates the specified Amazon Web Services Systems Manager document (SSM document) with the specified managed nodes or targets.</p> <p>When you associate a document with one or more managed nodes using IDs or tags, Amazon Web Services Systems Manager Agent (SSM Agent) running on the managed node processes the document and configures the node as specified.</p> <p>If you associate a document with a managed node that already has an associated document, the system returns the AssociationAlreadyExists exception.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CreateAssociationBatchResultSchema)),
          },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)) },
        },
      },
      '481': {
        description: 'InvalidDocument',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidDocumentSchema)) },
        },
      },
      '482': {
        description: 'InvalidDocumentVersion',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidDocumentVersionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidInstanceId',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidInstanceIdSchema)) },
        },
      },
      '484': {
        description: 'InvalidParameters',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidParametersSchema)) },
        },
      },
      '485': {
        description: 'DuplicateInstanceId',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(DuplicateInstanceIdSchema)) },
        },
      },
      '486': {
        description: 'AssociationLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AssociationLimitExceededSchema)),
          },
        },
      },
      '487': {
        description: 'UnsupportedPlatformType',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UnsupportedPlatformTypeSchema)),
          },
        },
      },
      '488': {
        description: 'InvalidOutputLocation',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidOutputLocationSchema)) },
        },
      },
      '489': {
        description: 'InvalidTarget',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidTargetSchema)) },
        },
      },
      '490': {
        description: 'InvalidSchedule',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidScheduleSchema)) },
        },
      },
      '491': {
        description: 'InvalidTargetMaps',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidTargetMapsSchema)) },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-target': Type.Literal('AmazonSSM.CreateAssociationBatch'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CreateAssociationBatchRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
