import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { UserListSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const usersHandler = new Hono().get(
  '/users',
  describeRoute({
    operationId: 'get-users',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  _embedded: Type.Optional(
                    Type.Object({
                      data: Type.Optional(
                        Type.Object({
                          users: Type.Optional(
                            Type.Array(UserListSchema, {
                              description: 'List of users matching the provided filter',
                            }),
                          ),
                        }),
                      ),
                    }),
                  ),
                  _links: Type.Optional(
                    Type.Object({
                      first: Type.Optional(
                        Type.Object({
                          href: Type.Optional(
                            Type.String({
                              examples: [
                                'https://api.nexmo.com/v0.2/users?order=desc&page_size=10',
                              ],
                            }),
                          ),
                        }),
                      ),
                      next: Type.Optional(
                        Type.Object({
                          href: Type.Optional(
                            Type.String({
                              examples: [
                                'https://api.nexmo.com/v0.2/users?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b829a650e69a39197bfd4c949f4243f60dc4babb696afa404d2f44e7775e32b967f2a1a0bb8fb259c0999ba5a4e501eaab55',
                              ],
                            }),
                          ),
                        }),
                      ),
                      prev: Type.Optional(
                        Type.Object({
                          href: Type.Optional(
                            Type.String({
                              examples: [
                                'https://api.nexmo.com/v0.2/users?order=desc&page_size=10&cursor=069626a3de11d2ec900dff5042197bd75f1ce41dafc3f2b2481eb9151086e59aae9dba3e3a8858dc355232d499c310fbfbec43923ff657c0de8d49ffed9f7edb',
                              ],
                            }),
                          ),
                        }),
                      ),
                      self: Type.Optional(
                        Type.Object({
                          href: Type.Optional(
                            Type.String({
                              examples: [
                                'https://api.nexmo.com/v0.2/users?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
                              ],
                            }),
                          ),
                        }),
                      ),
                    }),
                  ),
                  cursor: Type.Optional(
                    Type.String({
                      description: 'Current cursor',
                      examples: [
                        '88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
                      ],
                    }),
                  ),
                  page_size: Type.Optional(
                    Type.Integer({
                      description: 'The number of results returned on this page',
                      examples: [10],
                    }),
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
    toStandardSchemaV1(
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'asc' }),
        ),
        cursor: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
