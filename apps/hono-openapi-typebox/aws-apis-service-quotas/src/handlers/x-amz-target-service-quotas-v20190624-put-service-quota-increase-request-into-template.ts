import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DependencyAccessDeniedExceptionSchema,
  AccessDeniedExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  AWSServiceAccessNotEnabledExceptionSchema,
  TemplatesNotAvailableInRegionExceptionSchema,
  NoAvailableOrganizationExceptionSchema,
  NoSuchResourceExceptionSchema,
  IllegalArgumentExceptionSchema,
  PutServiceQuotaIncreaseRequestIntoTemplateResponseSchema,
  PutServiceQuotaIncreaseRequestIntoTemplateRequestSchema,
  QuotaExceededExceptionSchema,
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

export const xAmzTargetServiceQuotasV20190624PutServiceQuotaIncreaseRequestIntoTemplateHandler =
  new Hono().post(
    '/#X-Amz-Target=ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate',
    describeRoute({
      operationId: 'PutServiceQuotaIncreaseRequestIntoTemplate',
      description: 'Adds a quota increase request to your quota request template.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(PutServiceQuotaIncreaseRequestIntoTemplateResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'DependencyAccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DependencyAccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ServiceException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceExceptionSchema)) },
          },
        },
        '483': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'IllegalArgumentException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IllegalArgumentExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'QuotaExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(QuotaExceededExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'NoSuchResourceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NoSuchResourceExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'AWSServiceAccessNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AWSServiceAccessNotEnabledExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'TemplatesNotAvailableInRegionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TemplatesNotAvailableInRegionExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'NoAvailableOrganizationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NoAvailableOrganizationExceptionSchema)),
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
          'x-amz-target': Type.Literal(
            'ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate',
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PutServiceQuotaIncreaseRequestIntoTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
