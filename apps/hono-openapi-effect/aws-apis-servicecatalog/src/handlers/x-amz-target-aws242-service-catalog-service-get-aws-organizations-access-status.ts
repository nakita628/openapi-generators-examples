import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundExceptionSchema,
  OperationNotSupportedExceptionSchema,
  GetAWSOrganizationsAccessStatusOutputSchema,
  GetAWSOrganizationsAccessStatusInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceGetAwsOrganizationsAccessStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus',
    describeRoute({
      operationId: 'GetAWSOrganizationsAccessStatus',
      description:
        'Get the Access Status for Organizations portfolio share feature. This API can only be called by the management account in the organization or by a delegated admin.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GetAWSOrganizationsAccessStatusOutputSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'OperationNotSupportedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationNotSupportedExceptionSchema)),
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
            'AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GetAWSOrganizationsAccessStatusInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
