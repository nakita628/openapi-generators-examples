import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParametersExceptionSchema,
  BatchAssociateServiceActionWithProvisioningArtifactOutputSchema,
  BatchAssociateServiceActionWithProvisioningArtifactInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceBatchAssociateServiceActionWithProvisioningArtifactHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact',
    describeRoute({
      operationId: 'BatchAssociateServiceActionWithProvisioningArtifact',
      description: 'Associates multiple self-service actions with provisioning artifacts.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  BatchAssociateServiceActionWithProvisioningArtifactOutputSchema,
                ),
              ),
            },
          },
        },
        '480': {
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
            'AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact',
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(BatchAssociateServiceActionWithProvisioningArtifactInputSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
