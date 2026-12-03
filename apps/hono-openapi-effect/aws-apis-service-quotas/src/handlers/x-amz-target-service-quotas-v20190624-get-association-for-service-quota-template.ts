import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DependencyAccessDeniedExceptionSchema,
  AccessDeniedExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  AWSServiceAccessNotEnabledExceptionSchema,
  TemplatesNotAvailableInRegionExceptionSchema,
  NoAvailableOrganizationExceptionSchema,
  ServiceQuotaTemplateNotInUseExceptionSchema,
  GetAssociationForServiceQuotaTemplateResponseSchema,
  GetAssociationForServiceQuotaTemplateRequestSchema,
} from '../components'

export const xAmzTargetServiceQuotasV20190624GetAssociationForServiceQuotaTemplateHandler =
  new Hono().post(
    '/#X-Amz-Target=ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate',
    describeRoute({
      operationId: 'GetAssociationForServiceQuotaTemplate',
      description: 'Retrieves the status of the association for the quota request template.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GetAssociationForServiceQuotaTemplateResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'DependencyAccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DependencyAccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ServiceQuotaTemplateNotInUseException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ServiceQuotaTemplateNotInUseExceptionSchema),
              ),
            },
          },
        },
        '482': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AWSServiceAccessNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(AWSServiceAccessNotEnabledExceptionSchema),
              ),
            },
          },
        },
        '486': {
          description: 'TemplatesNotAvailableInRegionException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TemplatesNotAvailableInRegionExceptionSchema),
              ),
            },
          },
        },
        '487': {
          description: 'NoAvailableOrganizationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NoAvailableOrganizationExceptionSchema)),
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
            'ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate',
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(GetAssociationForServiceQuotaTemplateRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
