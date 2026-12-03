import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  OperationNotSupportedExceptionSchema,
  GetAWSOrganizationsAccessStatusOutputSchema,
  GetAWSOrganizationsAccessStatusInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceGetAwsOrganizationsAccessStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus',
    describeRoute({
      operationId: 'GetAWSOrganizationsAccessStatus',
      description:
        'Get the Access Status for Organizations portfolio share feature. This API can only be called by the management account in the organization or by a delegated admin.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetAWSOrganizationsAccessStatusOutputSchema) },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'OperationNotSupportedException',
          content: {
            'application/json': { schema: resolver(OperationNotSupportedExceptionSchema) },
          },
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
        'x-amz-target': z.literal('AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus'),
      }),
    ),
    validator('json', GetAWSOrganizationsAccessStatusInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
