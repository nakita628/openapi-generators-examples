import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  OptInRequiredExceptionSchema,
  InternalServerExceptionSchema,
  ServiceUnavailableExceptionSchema,
  AccessDeniedExceptionSchema,
  InvalidParameterValueExceptionSchema,
  ResourceNotFoundExceptionSchema,
  MissingAuthenticationTokenSchema,
  ThrottlingExceptionSchema,
  GetRecommendationPreferencesResponseSchema,
  GetRecommendationPreferencesRequestSchema,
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

export const xAmzTargetComputeOptimizerServiceGetRecommendationPreferencesHandler = new Hono().post(
  '/#X-Amz-Target=ComputeOptimizerService.GetRecommendationPreferences',
  describeRoute({
    operationId: 'GetRecommendationPreferences',
    description:
      '<p>Returns existing recommendation preferences, such as enhanced infrastructure metrics.</p> <p>Use the <code>scope</code> parameter to specify which preferences to return. You can specify to return preferences for an organization, a specific account ID, or a specific EC2 instance or Auto Scaling group Amazon Resource Name (ARN).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Activating enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(GetRecommendationPreferencesResponseSchema)),
          },
        },
      },
      '480': {
        description: 'OptInRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OptInRequiredExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InternalServerException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ServiceUnavailableException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'AccessDeniedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)) },
        },
      },
      '484': {
        description: 'InvalidParameterValueException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'MissingAuthenticationToken',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(MissingAuthenticationTokenSchema)),
          },
        },
      },
      '487': {
        description: 'ThrottlingException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
        },
      },
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        maxResults: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
  ),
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
        'x-amz-target': Type.Literal('ComputeOptimizerService.GetRecommendationPreferences'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(GetRecommendationPreferencesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
