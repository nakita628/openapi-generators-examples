import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeProvisioningArtifactOutputSchema,
  DescribeProvisioningArtifactInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceDescribeProvisioningArtifactHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningArtifact',
    describeRoute({
      operationId: 'DescribeProvisioningArtifact',
      description:
        'Gets information about the specified provisioning artifact (also known as a version) for the specified product.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DescribeProvisioningArtifactOutputSchema)),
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
          description: 'InvalidParametersException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParametersExceptionSchema)),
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
            'AWS242ServiceCatalogService.DescribeProvisioningArtifact',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DescribeProvisioningArtifactInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
