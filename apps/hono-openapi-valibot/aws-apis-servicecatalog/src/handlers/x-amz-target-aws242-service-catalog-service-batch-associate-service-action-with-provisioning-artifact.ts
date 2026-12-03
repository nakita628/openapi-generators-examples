import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(BatchAssociateServiceActionWithProvisioningArtifactOutputSchema),
            },
          },
        },
        '480': {
          description: 'InvalidParametersException',
          content: { 'application/json': { schema: resolver(InvalidParametersExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal(
          'AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact',
        ),
      }),
    ),
    validator('json', BatchAssociateServiceActionWithProvisioningArtifactInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
