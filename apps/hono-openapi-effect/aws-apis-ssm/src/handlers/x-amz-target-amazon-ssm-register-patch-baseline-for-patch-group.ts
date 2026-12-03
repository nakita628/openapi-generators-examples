import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidResourceIdSchema,
  InternalServerErrorSchema,
  DoesNotExistExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  RegisterPatchBaselineForPatchGroupResultSchema,
  RegisterPatchBaselineForPatchGroupRequestSchema,
  AlreadyExistsExceptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmRegisterPatchBaselineForPatchGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.RegisterPatchBaselineForPatchGroup',
  describeRoute({
    operationId: 'RegisterPatchBaselineForPatchGroup',
    description: 'Registers a patch baseline for a patch group.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(RegisterPatchBaselineForPatchGroupResultSchema),
            ),
          },
        },
      },
      '480': {
        description: 'AlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AlreadyExistsExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'DoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DoesNotExistExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidResourceId',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidResourceIdSchema)),
          },
        },
      },
      '483': {
        description: 'ResourceLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceLimitExceededExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AmazonSSM.RegisterPatchBaselineForPatchGroup'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(RegisterPatchBaselineForPatchGroupRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
