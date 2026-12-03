import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { _401ResponseSchema, GetAllAccountResponseSchema } from '../components'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    operationId: 'GetAllAccounts',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                _embedded: z.array(GetAllAccountResponseSchema).exactOptional(),
                _links: z
                  .object({
                    first: z
                      .object({
                        href: z
                          .string()
                          .meta({
                            examples: [
                              'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
                            ],
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    last: z
                      .object({
                        href: z
                          .string()
                          .meta({
                            examples: [
                              'https://api.nexmo.com/beta/chatapp-accounts?page_number=4&page_size=10',
                            ],
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    next: z
                      .object({
                        href: z
                          .string()
                          .meta({
                            examples: [
                              'https://api.nexmo.com/beta/chatapp-accounts?page_number=3&page_size=10',
                            ],
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    prev: z
                      .object({
                        href: z
                          .string()
                          .meta({
                            examples: [
                              'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
                            ],
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    self: z
                      .object({
                        href: z
                          .string()
                          .meta({
                            examples: [
                              'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
                            ],
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
                page_number: z
                  .int()
                  .meta({ examples: [1] })
                  .exactOptional(),
                page_size: z
                  .int()
                  .meta({ examples: [10] })
                  .exactOptional(),
              }),
            ),
          },
        },
        description: 'OK.',
      },
      '401': {
        content: { 'application/json': { schema: resolver(_401ResponseSchema) } },
        description: 'Unauthorized.',
      },
    },
    security: [{ bearerAuth: [] }, { basicAuth: [] }],
    summary: 'Retrieve all accounts you own',
    tags: ['Account'],
  }),
  validator(
    'query',
    z.object({
      provider: z.enum(['messenger', 'viber_service_msg', 'whatsapp']).exactOptional(),
      page_number: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .meta({ examples: [1] })
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .meta({ examples: [1] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
