import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  OrganizationAccessDeniedExceptionSchema,
  NoSuchOrganizationConformancePackExceptionSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  GetOrganizationConformancePackDetailedStatusResponseSchema,
  GetOrganizationConformancePackDetailedStatusRequestSchema,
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

export const xAmzTargetStarlingDoveServiceGetOrganizationConformancePackDetailedStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.GetOrganizationConformancePackDetailedStatus',
    describeRoute({
      operationId: 'GetOrganizationConformancePackDetailedStatus',
      description:
        'Returns detailed status for each member account within an organization for a given organization conformance pack.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(GetOrganizationConformancePackDetailedStatusResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'NoSuchOrganizationConformancePackException',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(NoSuchOrganizationConformancePackExceptionSchema),
              ),
            },
          },
        },
        '481': {
          description: 'InvalidLimitException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidLimitExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'OrganizationAccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OrganizationAccessDeniedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Limit: Type.Optional(Type.String()),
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
            'StarlingDoveService.GetOrganizationConformancePackDetailedStatus',
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(GetOrganizationConformancePackDetailedStatusRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
