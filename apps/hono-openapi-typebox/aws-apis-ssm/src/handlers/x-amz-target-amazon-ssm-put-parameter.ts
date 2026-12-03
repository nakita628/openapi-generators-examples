import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const xAmzTargetAmazonSsmPutParameterHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.PutParameter',
  describeRoute({
    operationId: 'PutParameter',
    description: 'Add a parameter to the system.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(PutParameterResultSchema)) },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)) },
        },
      },
      '481': {
        description: 'InvalidKeyId',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidKeyIdSchema)) },
        },
      },
      '482': {
        description: 'ParameterLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ParameterLimitExceededSchema)),
          },
        },
      },
      '483': {
        description: 'TooManyUpdates',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(TooManyUpdatesSchema)) },
        },
      },
      '484': {
        description: 'ParameterAlreadyExists',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ParameterAlreadyExistsSchema)),
          },
        },
      },
      '485': {
        description: 'HierarchyLevelLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(HierarchyLevelLimitExceededExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'HierarchyTypeMismatchException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(HierarchyTypeMismatchExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'InvalidAllowedPatternException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidAllowedPatternExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'ParameterMaxVersionLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ParameterMaxVersionLimitExceededSchema)),
          },
        },
      },
      '489': {
        description: 'ParameterPatternMismatchException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ParameterPatternMismatchExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'UnsupportedParameterType',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UnsupportedParameterTypeSchema)),
          },
        },
      },
      '491': {
        description: 'PoliciesLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PoliciesLimitExceededExceptionSchema)),
          },
        },
      },
      '492': {
        description: 'InvalidPolicyTypeException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidPolicyTypeExceptionSchema)),
          },
        },
      },
      '493': {
        description: 'InvalidPolicyAttributeException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidPolicyAttributeExceptionSchema)),
          },
        },
      },
      '494': {
        description: 'IncompatiblePolicyException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(IncompatiblePolicyExceptionSchema)),
          },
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
        'x-amz-target': Type.Literal('AmazonSSM.PutParameter'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(PutParameterRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
