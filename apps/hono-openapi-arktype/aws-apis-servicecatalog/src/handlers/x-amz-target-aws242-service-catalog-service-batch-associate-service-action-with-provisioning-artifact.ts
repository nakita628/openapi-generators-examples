import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target':
          "'AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact'",
      }),
    ),
    validator('json', BatchAssociateServiceActionWithProvisioningArtifactInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
