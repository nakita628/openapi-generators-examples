import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UserCreditCardAddResponseSchema,
  UserCreditCardDeleteResponseSchema,
  UserCreditCardUpdateResponseSchema,
  UserCreditCardsListResponseSchema,
} from '../components'

export const cardHandler = new Hono()
  .get(
    '/card',
    describeRoute({
      summary: "List user's credit cards",
      tags: ['Payment'],
      operationId: 'UserCreditCardsList',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/card is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/payment-method/credit-cards instead. It will be removed on 2026-09-22.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: { 'application/json': { schema: resolver(UserCreditCardsListResponseSchema) } },
        },
        '410': {
          description: 'URI no longer exists and has been permanently removed',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z.string().exactOptional(),
                  errors: z
                    .array(
                      z.object({
                        message: z.string().exactOptional(),
                        error_code: z
                          .literal('retired_api_endpoint')
                          .meta({
                            description: 'retired_api_endpoint: This endpoint has been removed.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['payments:read'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/card',
    describeRoute({
      summary: 'Add credit card for user',
      tags: ['Payment'],
      operationId: 'UserCreditCardAdd',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/card is deprecated and will be removed on 2026-03-11.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: { 'application/json': { schema: resolver(UserCreditCardAddResponseSchema) } },
        },
        '410': {
          description: 'URI no longer exists and has been permanently removed',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z.string().exactOptional(),
                  errors: z
                    .array(
                      z.object({
                        message: z.string().exactOptional(),
                        error_code: z
                          .literal('retired_api_endpoint')
                          .meta({
                            description: 'retired_api_endpoint: This endpoint has been removed.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['payments:write'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/card/:card_id',
    describeRoute({
      summary: "Update user's credit card",
      tags: ['Payment'],
      operationId: 'UserCreditCardUpdate',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/card/{card_id} is deprecated and will be removed on 2026-03-11.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: { 'application/json': { schema: resolver(UserCreditCardUpdateResponseSchema) } },
        },
        '410': {
          description: 'URI no longer exists and has been permanently removed',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z.string().exactOptional(),
                  errors: z
                    .array(
                      z.object({
                        message: z.string().exactOptional(),
                        error_code: z
                          .literal('retired_api_endpoint')
                          .meta({
                            description: 'retired_api_endpoint: This endpoint has been removed.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['payments:read'] }],
    }),
    validator('param', z.object({ card_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/card/:card_id',
    describeRoute({
      summary: "Delete user's credit card",
      tags: ['Payment'],
      operationId: 'UserCreditCardDelete',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/card/{card_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/payment-method/credit-card/{payment_method_id} instead. It will be removed on 2026-09-22.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: { 'application/json': { schema: resolver(UserCreditCardDeleteResponseSchema) } },
        },
        '410': {
          description: 'URI no longer exists and has been permanently removed',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z.string().exactOptional(),
                  errors: z
                    .array(
                      z.object({
                        message: z.string().exactOptional(),
                        error_code: z
                          .literal('retired_api_endpoint')
                          .meta({
                            description: 'retired_api_endpoint: This endpoint has been removed.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['payments:write'] }],
    }),
    validator('param', z.object({ card_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
