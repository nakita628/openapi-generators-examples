import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWS242ServiceCatalogService.CreateServiceAction'),
    }),
  ),
  validator('json', CreateServiceActionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
