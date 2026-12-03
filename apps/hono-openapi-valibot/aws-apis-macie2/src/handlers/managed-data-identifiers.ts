import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ nextToken: v.string() }))),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.partial(
      v.object({
        nextToken: v.pipe(
          v.string(),
          v.description(
            'The nextToken string that specifies which page of results to return in a paginated response.',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
