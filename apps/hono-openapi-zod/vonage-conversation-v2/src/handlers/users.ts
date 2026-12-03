import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { UserListSchema } from '../components'

export const usersHandler = new Hono().get(
  '/users',
  describeRoute({
    operationId: 'get-users',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                _embedded: z
                  .object({
                    data: z
                      .object({
                        users: z
                          .array(UserListSchema)
                          .meta({ description: 'List of users matching the provided filter' })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
                _links: z
                  .object({
                    first: z
                      .object({
                        href: z
                          .string()
                          .meta({
                            examples: ['https://api.nexmo.com/v0.2/users?order=desc&page_size=10'],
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
                              'https://api.nexmo.com/v0.2/users?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b829a650e69a39197bfd4c949f4243f60dc4babb696afa404d2f44e7775e32b967f2a1a0bb8fb259c0999ba5a4e501eaab55',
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
                              'https://api.nexmo.com/v0.2/users?order=desc&page_size=10&cursor=069626a3de11d2ec900dff5042197bd75f1ce41dafc3f2b2481eb9151086e59aae9dba3e3a8858dc355232d499c310fbfbec43923ff657c0de8d49ffed9f7edb',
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
                              'https://api.nexmo.com/v0.2/users?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
                            ],
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
                cursor: z
                  .string()
                  .meta({
                    description: 'Current cursor',
                    examples: [
                      '88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
                    ],
                  })
                  .exactOptional(),
                page_size: z
                  .int()
                  .meta({
                    description: 'The number of results returned on this page',
                    examples: [10],
                  })
                  .exactOptional(),
              }),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'List Users',
  }),
  validator(
    'query',
    z.object({
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(100),
        )
        .default(10)
        .exactOptional(),
      order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      cursor: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
