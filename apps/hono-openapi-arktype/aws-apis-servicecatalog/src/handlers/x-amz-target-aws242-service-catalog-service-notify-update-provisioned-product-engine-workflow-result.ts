import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target':
          "'AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult'",
      }),
    ),
    validator('json', NotifyUpdateProvisionedProductEngineWorkflowResultInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
