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
  DeleteServiceQuotaIncreaseRequestFromTemplateResponseSchema,
  DeleteServiceQuotaIncreaseRequestFromTemplateRequestSchema,
  NoSuchResourceExceptionSchema,
  IllegalArgumentExceptionSchema,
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

export const xAmzTargetServiceQuotasV20190624DeleteServiceQuotaIncreaseRequestFromTemplateHandler =
  new Hono().post(
    '/#X-Amz-Target=ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate',
    describeRoute({
      operationId: 'DeleteServiceQuotaIncreaseRequestFromTemplate',
      description:
        'Deletes the quota increase request for the specified quota from your quota request template.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(DeleteServiceQuotaIncreaseRequestFromTemplateResponseSchema),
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
          description: 'ServiceException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceExceptionSchema)) },
          },
        },
        '482': {
          description: 'DependencyAccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DependencyAccessDeniedExceptionSchema)),
            },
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
          description: 'NoSuchResourceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NoSuchResourceExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'IllegalArgumentException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IllegalArgumentExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'AWSServiceAccessNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AWSServiceAccessNotEnabledExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'TemplatesNotAvailableInRegionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TemplatesNotAvailableInRegionExceptionSchema)),
            },
          },
        },
        '488': {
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
            'ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate',
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(DeleteServiceQuotaIncreaseRequestFromTemplateRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
