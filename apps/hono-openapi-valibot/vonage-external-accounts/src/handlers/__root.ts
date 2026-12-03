import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  _embedded: v.array(GetAllAccountResponseSchema),
                  _links: v.partial(
                    v.object({
                      first: v.partial(
                        v.object({
                          href: v.pipe(
                            v.string(),
                            v.metadata({
                              examples: [
                                'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
                              ],
                            }),
                          ),
                        }),
                      ),
                      last: v.partial(
                        v.object({
                          href: v.pipe(
                            v.string(),
                            v.metadata({
                              examples: [
                                'https://api.nexmo.com/beta/chatapp-accounts?page_number=4&page_size=10',
                              ],
                            }),
                          ),
                        }),
                      ),
                      next: v.partial(
                        v.object({
                          href: v.pipe(
                            v.string(),
                            v.metadata({
                              examples: [
                                'https://api.nexmo.com/beta/chatapp-accounts?page_number=3&page_size=10',
                              ],
                            }),
                          ),
                        }),
                      ),
                      prev: v.partial(
                        v.object({
                          href: v.pipe(
                            v.string(),
                            v.metadata({
                              examples: [
                                'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
                              ],
                            }),
                          ),
                        }),
                      ),
                      self: v.partial(
                        v.object({
                          href: v.pipe(
                            v.string(),
                            v.metadata({
                              examples: [
                                'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
                              ],
                            }),
                          ),
                        }),
                      ),
                    }),
                  ),
                  page_number: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.metadata({ examples: [1] }),
                  ),
                  page_size: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.metadata({ examples: [10] }),
                  ),
                }),
              ),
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
    v.object({
      provider: v.optional(v.picklist(['messenger', 'viber_service_msg', 'whatsapp'])),
      page_number: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '1',
        ),
        v.metadata({ examples: [1], default: 1 }),
      ),
      page_size: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '20',
        ),
        v.metadata({ examples: [1], default: 20 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
