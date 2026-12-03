import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  DisassociateServiceActionFromProvisioningArtifactOutputSchema,
  DisassociateServiceActionFromProvisioningArtifactInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceDisassociateServiceActionFromProvisioningArtifactHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DisassociateServiceActionFromProvisioningArtifact',
    describeRoute({
      operationId: 'DisassociateServiceActionFromProvisioningArtifact',
      description:
        'Disassociates the specified self-service action association from the specified provisioning artifact.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DisassociateServiceActionFromProvisioningArtifactOutputSchema),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
          'AWS242ServiceCatalogService.DisassociateServiceActionFromProvisioningArtifact',
        ),
      }),
    ),
    validator('json', DisassociateServiceActionFromProvisioningArtifactInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
