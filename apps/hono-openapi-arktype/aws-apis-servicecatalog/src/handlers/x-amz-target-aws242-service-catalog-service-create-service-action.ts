import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParametersExceptionSchema,
  LimitExceededExceptionSchema,
  CreateServiceActionOutputSchema,
  CreateServiceActionInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceCreateServiceActionHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.CreateServiceAction',
  describeRoute({
    operationId: 'CreateServiceAction',
    description: 'Creates a self-service action.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateServiceActionOutputSchema) } },
      },
      '480': {
        description: 'InvalidParametersException',
        content: { 'application/json': { schema: resolver(InvalidParametersExceptionSchema) } },
      },
      '481': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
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
      'x-amz-target': "'AWS242ServiceCatalogService.CreateServiceAction'",
    }),
  ),
  validator('json', CreateServiceActionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
