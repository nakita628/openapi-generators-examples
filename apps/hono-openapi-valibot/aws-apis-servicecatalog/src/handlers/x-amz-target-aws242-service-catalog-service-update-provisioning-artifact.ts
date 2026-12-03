import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UpdateProvisioningArtifactOutputSchema,
  UpdateProvisioningArtifactInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceUpdateProvisioningArtifactHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisioningArtifact',
    describeRoute({
      operationId: 'UpdateProvisioningArtifact',
      description:
        '<p>Updates the specified provisioning artifact (also known as a version) for the specified product.</p> <p>You cannot update a provisioning artifact for a product that was shared with you.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateProvisioningArtifactOutputSchema) },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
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
        'x-amz-target': v.literal('AWS242ServiceCatalogService.UpdateProvisioningArtifact'),
      }),
    ),
    validator('json', UpdateProvisioningArtifactInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
