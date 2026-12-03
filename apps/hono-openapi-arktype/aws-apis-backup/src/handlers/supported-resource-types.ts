import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ServiceUnavailableExceptionSchema,
  GetSupportedResourceTypesOutputSchema,
} from '../components'

export const supportedResourceTypesHandler = new Hono().get(
  '/supported-resource-types',
  describeRoute({
    operationId: 'GetSupportedResourceTypes',
    description: 'Returns the Amazon Web Services resource types supported by Backup.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetSupportedResourceTypesOutputSchema) },
        },
      },
      '480': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
