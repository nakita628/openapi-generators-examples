import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidStateExceptionSchema,
  CreateProvisionedProductPlanOutputSchema,
  CreateProvisionedProductPlanInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceCreateProvisionedProductPlanHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisionedProductPlan',
    describeRoute({
      operationId: 'CreateProvisionedProductPlan',
      description:
        '<p>Creates a plan.</p> <p>A plan includes the list of resources to be created (when provisioning a new product) or modified (when updating a provisioned product) when the plan is executed.</p> <p>You can create one plan for each provisioned product. To create a plan for an existing provisioned product, the product status must be AVAILABLE or TAINTED.</p> <p>To view the resource changes in the change set, use <a>DescribeProvisionedProductPlan</a>. To create or modify the provisioned product, use <a>ExecuteProvisionedProductPlan</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateProvisionedProductPlanOutputSchema) },
          },
        },
        '480': {
          description: 'InvalidParametersException',
          content: { 'application/json': { schema: resolver(InvalidParametersExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InvalidStateException',
          content: { 'application/json': { schema: resolver(InvalidStateExceptionSchema) } },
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
        'x-amz-target': z.literal('AWS242ServiceCatalogService.CreateProvisionedProductPlan'),
      }),
    ),
    validator('json', CreateProvisionedProductPlanInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
