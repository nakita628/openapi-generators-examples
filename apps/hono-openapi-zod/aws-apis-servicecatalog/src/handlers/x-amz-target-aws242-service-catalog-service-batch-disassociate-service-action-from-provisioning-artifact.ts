import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal(
          'AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact',
        ),
      }),
    ),
    validator('json', BatchDisassociateServiceActionFromProvisioningArtifactInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
