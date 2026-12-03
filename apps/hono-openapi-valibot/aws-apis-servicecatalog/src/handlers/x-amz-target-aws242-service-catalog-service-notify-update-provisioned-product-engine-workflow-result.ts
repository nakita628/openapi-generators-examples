import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  NotifyUpdateProvisionedProductEngineWorkflowResultOutputSchema,
  NotifyUpdateProvisionedProductEngineWorkflowResultInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceNotifyUpdateProvisionedProductEngineWorkflowResultHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult',
    describeRoute({
      operationId: 'NotifyUpdateProvisionedProductEngineWorkflowResult',
      description: ' Notifies the result of the update engine execution. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(NotifyUpdateProvisionedProductEngineWorkflowResultOutputSchema),
            },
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
          'AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult',
        ),
      }),
    ),
    validator('json', NotifyUpdateProvisionedProductEngineWorkflowResultInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
