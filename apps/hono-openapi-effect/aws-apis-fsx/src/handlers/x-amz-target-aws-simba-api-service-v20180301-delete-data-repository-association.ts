import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BadRequestSchema,
  InternalServerErrorSchema,
  ServiceLimitExceededSchema,
  IncompatibleParameterErrorSchema,
  DeleteDataRepositoryAssociationResponseSchema,
  DeleteDataRepositoryAssociationRequestSchema,
  DataRepositoryAssociationNotFoundSchema,
} from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301DeleteDataRepositoryAssociationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DeleteDataRepositoryAssociation',
    describeRoute({
      operationId: 'DeleteDataRepositoryAssociation',
      description:
        'Deletes a data repository association on an Amazon FSx for Lustre file system. Deleting the data repository association unlinks the file system from the Amazon S3 bucket. When deleting a data repository association, you have the option of deleting the data in the file system that corresponds to the data repository association. Data repository associations are supported for all file systems except for <code>Scratch_1</code> deployment type.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DeleteDataRepositoryAssociationResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'BadRequest',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BadRequestSchema)) },
          },
        },
        '481': {
          description: 'IncompatibleParameterError',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IncompatibleParameterErrorSchema)),
            },
          },
        },
        '482': {
          description: 'DataRepositoryAssociationNotFound',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DataRepositoryAssociationNotFoundSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceLimitExceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceLimitExceededSchema)),
            },
          },
        },
        '484': {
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
            'AWSSimbaAPIService_v20180301.DeleteDataRepositoryAssociation',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DeleteDataRepositoryAssociationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
