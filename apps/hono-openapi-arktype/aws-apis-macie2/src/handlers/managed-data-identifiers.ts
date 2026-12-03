import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ListManagedDataIdentifiersResponseSchema } from '../components'

export const managedDataIdentifiersHandler = new Hono().post(
  '/managed-data-identifiers/list',
  describeRoute({
    operationId: 'ListManagedDataIdentifiers',
    description:
      'Retrieves information about all the managed data identifiers that Amazon Macie currently provides.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListManagedDataIdentifiersResponseSchema) },
        },
      },
    },
  }),
  validator('query', type({ 'nextToken?': 'string' })),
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
  validator(
    'json',
    type({
      'nextToken?': type('string').describe(
        'The nextToken string that specifies which page of results to return in a paginated response.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
