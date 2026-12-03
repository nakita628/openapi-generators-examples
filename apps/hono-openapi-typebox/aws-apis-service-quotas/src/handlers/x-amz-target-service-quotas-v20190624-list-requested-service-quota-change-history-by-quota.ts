import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccessDeniedExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  NoSuchResourceExceptionSchema,
  IllegalArgumentExceptionSchema,
  InvalidPaginationTokenExceptionSchema,
  ListRequestedServiceQuotaChangeHistoryByQuotaResponseSchema,
  ListRequestedServiceQuotaChangeHistoryByQuotaRequestSchema,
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

export const xAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistoryByQuotaHandler =
  new Hono().post(
    '/#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistoryByQuota',
    describeRoute({
      operationId: 'ListRequestedServiceQuotaChangeHistoryByQuota',
      description: 'Retrieves the quota increase requests for the specified quota.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(ListRequestedServiceQuotaChangeHistoryByQuotaResponseSchema),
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
          description: 'NoSuchResourceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NoSuchResourceExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'IllegalArgumentException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IllegalArgumentExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidPaginationTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidPaginationTokenExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceExceptionSchema)) },
          },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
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
          'x-amz-target': Type.Literal(
            'ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistoryByQuota',
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(ListRequestedServiceQuotaChangeHistoryByQuotaRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
