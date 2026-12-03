import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  TooManyUpdatesSchema,
  InvalidKeyIdSchema,
  PutParameterResultSchema,
  PutParameterRequestSchema,
  ParameterLimitExceededSchema,
  ParameterAlreadyExistsSchema,
  HierarchyLevelLimitExceededExceptionSchema,
  HierarchyTypeMismatchExceptionSchema,
  InvalidAllowedPatternExceptionSchema,
  ParameterMaxVersionLimitExceededSchema,
  ParameterPatternMismatchExceptionSchema,
  UnsupportedParameterTypeSchema,
  PoliciesLimitExceededExceptionSchema,
  InvalidPolicyTypeExceptionSchema,
  InvalidPolicyAttributeExceptionSchema,
  IncompatiblePolicyExceptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmPutParameterHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.PutParameter',
  describeRoute({
    operationId: 'PutParameter',
    description: 'Add a parameter to the system.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PutParameterResultSchema)),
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
        description: 'InvalidKeyId',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidKeyIdSchema)) },
        },
      },
      '482': {
        description: 'ParameterLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ParameterLimitExceededSchema)),
          },
        },
      },
      '483': {
        description: 'TooManyUpdates',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(TooManyUpdatesSchema)) },
        },
      },
      '484': {
        description: 'ParameterAlreadyExists',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ParameterAlreadyExistsSchema)),
          },
        },
      },
      '485': {
        description: 'HierarchyLevelLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(HierarchyLevelLimitExceededExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'HierarchyTypeMismatchException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(HierarchyTypeMismatchExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'InvalidAllowedPatternException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidAllowedPatternExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'ParameterMaxVersionLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ParameterMaxVersionLimitExceededSchema)),
          },
        },
      },
      '489': {
        description: 'ParameterPatternMismatchException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ParameterPatternMismatchExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'UnsupportedParameterType',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnsupportedParameterTypeSchema)),
          },
        },
      },
      '491': {
        description: 'PoliciesLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PoliciesLimitExceededExceptionSchema)),
          },
        },
      },
      '492': {
        description: 'InvalidPolicyTypeException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidPolicyTypeExceptionSchema)),
          },
        },
      },
      '493': {
        description: 'InvalidPolicyAttributeException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidPolicyAttributeExceptionSchema)),
          },
        },
      },
      '494': {
        description: 'IncompatiblePolicyException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(IncompatiblePolicyExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AmazonSSM.PutParameter'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(PutParameterRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
