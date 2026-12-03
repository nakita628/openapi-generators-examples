import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  OrganizationAccessDeniedExceptionSchema,
  NoSuchOrganizationConformancePackExceptionSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  GetOrganizationConformancePackDetailedStatusResponseSchema,
  GetOrganizationConformancePackDetailedStatusRequestSchema,
} from '../components'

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
                Schema.toStandardSchemaV1(
                  GetOrganizationConformancePackDetailedStatusResponseSchema,
                ),
              ),
            },
          },
        },
        '480': {
          description: 'NoSuchOrganizationConformancePackException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(NoSuchOrganizationConformancePackExceptionSchema),
              ),
            },
          },
        },
        '481': {
          description: 'InvalidLimitException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidLimitExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'OrganizationAccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationAccessDeniedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Limit: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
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
            'StarlingDoveService.GetOrganizationConformancePackDetailedStatus',
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(GetOrganizationConformancePackDetailedStatusRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
