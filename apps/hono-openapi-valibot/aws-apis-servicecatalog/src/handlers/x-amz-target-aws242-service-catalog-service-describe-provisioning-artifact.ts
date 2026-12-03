import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'application/json': { schema: resolver(DescribeProvisioningArtifactOutputSchema) },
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
        'x-amz-target': v.literal('AWS242ServiceCatalogService.DescribeProvisioningArtifact'),
      }),
    ),
    validator('json', DescribeProvisioningArtifactInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
