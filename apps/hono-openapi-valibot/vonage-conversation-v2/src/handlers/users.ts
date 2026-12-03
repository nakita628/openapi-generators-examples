import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  _embedded: v.partial(
                    v.object({
                      data: v.partial(
                        v.object({
                          users: v.pipe(
                            v.array(UserListSchema),
                            v.description('List of users matching the provided filter'),
                          ),
                        }),
                      ),
                    }),
                  ),
                  _links: v.partial(
                    v.object({
                      first: v.partial(
                        v.object({
                          href: v.pipe(
                            v.string(),
                            v.metadata({
                              examples: [
                                'https://api.nexmo.com/v0.2/users?order=desc&page_size=10',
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
                                'https://api.nexmo.com/v0.2/users?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b829a650e69a39197bfd4c949f4243f60dc4babb696afa404d2f44e7775e32b967f2a1a0bb8fb259c0999ba5a4e501eaab55',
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
                                'https://api.nexmo.com/v0.2/users?order=desc&page_size=10&cursor=069626a3de11d2ec900dff5042197bd75f1ce41dafc3f2b2481eb9151086e59aae9dba3e3a8858dc355232d499c310fbfbec43923ff657c0de8d49ffed9f7edb',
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
                                'https://api.nexmo.com/v0.2/users?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
                              ],
                            }),
                          ),
                        }),
                      ),
                    }),
                  ),
                  cursor: v.pipe(
                    v.string(),
                    v.description('Current cursor'),
                    v.metadata({
                      examples: [
                        '88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
                      ],
                    }),
                  ),
                  page_size: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The number of results returned on this page'),
                    v.metadata({ examples: [10] }),
                  ),
                }),
              ),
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
    v.object({
      page_size: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(100),
          ),
          '10',
        ),
        v.metadata({ default: 10 }),
      ),
      order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
      cursor: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
