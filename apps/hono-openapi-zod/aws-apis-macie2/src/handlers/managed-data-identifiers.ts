import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator('query', z.object({ nextToken: z.string().exactOptional() })),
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
    }),
  ),
  validator(
    'json',
    z.object({
      nextToken: z
        .string()
        .meta({
          description:
            'The nextToken string that specifies which page of results to return in a paginated response.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
