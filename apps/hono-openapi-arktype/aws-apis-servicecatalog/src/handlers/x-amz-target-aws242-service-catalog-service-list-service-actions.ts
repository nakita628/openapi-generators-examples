import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParametersExceptionSchema,
  ListServiceActionsOutputSchema,
  ListServiceActionsInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceListServiceActionsHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActions',
  describeRoute({
    operationId: 'ListServiceActions',
    description: 'Lists all self-service actions.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListServiceActionsOutputSchema) } },
      },
      '480': {
        description: 'InvalidParametersException',
        content: { 'application/json': { schema: resolver(InvalidParametersExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'PageSize?': 'string', 'PageToken?': 'string' })),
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
      'x-amz-target': "'AWS242ServiceCatalogService.ListServiceActions'",
    }),
  ),
  validator('json', ListServiceActionsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
