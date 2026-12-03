import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParametersExceptionSchema,
  BatchDisassociateServiceActionFromProvisioningArtifactOutputSchema,
  BatchDisassociateServiceActionFromProvisioningArtifactInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceBatchDisassociateServiceActionFromProvisioningArtifactHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact',
    describeRoute({
      operationId: 'BatchDisassociateServiceActionFromProvisioningArtifact',
      description:
        'Disassociates a batch of self-service actions from the specified provisioning artifact.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(BatchDisassociateServiceActionFromProvisioningArtifactOutputSchema),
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
          "'AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact'",
      }),
    ),
    validator('json', BatchDisassociateServiceActionFromProvisioningArtifactInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
