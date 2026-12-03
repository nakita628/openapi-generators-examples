import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWS242ServiceCatalogService.DescribeProvisioningArtifact'",
      }),
    ),
    validator('json', DescribeProvisioningArtifactInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
