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
  DisassociateServiceQuotaTemplateResponseSchema,
  DisassociateServiceQuotaTemplateRequestSchema,
  ServiceQuotaTemplateNotInUseExceptionSchema,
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

export const xAmzTargetServiceQuotasV20190624DisassociateServiceQuotaTemplateHandler =
  new Hono().post(
    '/#X-Amz-Target=ServiceQuotasV20190624.DisassociateServiceQuotaTemplate',
    describeRoute({
      operationId: 'DisassociateServiceQuotaTemplate',
      description:
        'Disables your quota request template. After a template is disabled, the quota increase requests in the template are not applied to new accounts in your organization. Disabling a quota request template does not apply its quota increase requests.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DisassociateServiceQuotaTemplateResponseSchema)),
            },
          },
        },
        '480': {
          description: 'DependencyAccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DependencyAccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ServiceQuotaTemplateNotInUseException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceQuotaTemplateNotInUseExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceExceptionSchema)) },
          },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AWSServiceAccessNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AWSServiceAccessNotEnabledExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'TemplatesNotAvailableInRegionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TemplatesNotAvailableInRegionExceptionSchema)),
            },
          },
        },
        '487': {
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
          'x-amz-target': Type.Literal('ServiceQuotasV20190624.DisassociateServiceQuotaTemplate'),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DisassociateServiceQuotaTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
