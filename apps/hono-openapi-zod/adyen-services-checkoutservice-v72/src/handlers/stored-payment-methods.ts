import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ListStoredPaymentMethodsResponseSchema,
  StoredPaymentMethodRequestSchema,
  StoredPaymentMethodResourceSchema,
} from '../components'

export const storedPaymentMethodsHandler = new Hono()
  .get(
    '/storedPaymentMethods',
    describeRoute({
      tags: ['Recurring'],
      summary: 'Get tokens for stored payment details',
      description:
        "Lists the tokens for stored payment details for the shopper identified in the path, if there are any available. The token ID can be used with payment requests for the shopper's payment. A summary of the stored details is included.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n\n* API tokenise payment details",
      operationId: 'get-storedPaymentMethods',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(ListStoredPaymentMethodsResponseSchema),
              examples: {
                success: { $ref: '#/components/examples/get-storedPaymentMethods-success-200' },
              },
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'query',
      z.object({
        shopperReference: z.string().exactOptional(),
        merchantAccount: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/storedPaymentMethods',
    describeRoute({
      tags: ['Recurring'],
      summary: 'Create a token to store payment details',
      description:
        "Creates a token to store the shopper's payment details. This token can be used for the shopper's future payments.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n\n* API tokenise payment details",
      operationId: 'post-storedPaymentMethods',
      responses: {
        '201': {
          description:
            'Created - the request has been fulfilled and has resulted in one or more new resources being created.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': {
              schema: resolver(StoredPaymentMethodResourceSchema),
              examples: {
                'encrypted-card-details': {
                  $ref: '#/components/examples/post-storedPaymentMethods-encrypted-card-details-201',
                },
                'unencrypted-card-details': {
                  $ref: '#/components/examples/post-storedPaymentMethods-unencrypted-card-details-201',
                },
              },
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    validator('json', StoredPaymentMethodRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/storedPaymentMethods/:storedPaymentMethodId',
    describeRoute({
      tags: ['Recurring'],
      summary: 'Delete a token for stored payment details',
      description:
        'Deletes the token identified in the path. The token can no longer be used with payment requests.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n\n* API tokenise payment details',
      operationId: 'delete-storedPaymentMethods-storedPaymentMethodId',
      responses: {
        '204': {
          description:
            'No Content - look at the actual response code for the status of the request. ',
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ storedPaymentMethodId: z.string() })),
    validator('query', z.object({ shopperReference: z.string(), merchantAccount: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
