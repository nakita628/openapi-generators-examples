import { t, type UnwrapSchema } from 'elysia'
import { UserListSchema } from '../../components/schemas'

export const UsersModel = {
  getUsersQuery: t.Object({
    page_size: t.Optional(t.Integer({ maximum: 100, default: 10 })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'asc' })),
    cursor: t.Optional(t.String()),
  }),
  getUsersResponse200: t.Object({
    _embedded: t.Optional(
      t.Object({
        data: t.Optional(
          t.Object({
            users: t.Optional(
              t.Array(UserListSchema, {
                description: 'List of users matching the provided filter',
              }),
            ),
          }),
        ),
      }),
    ),
    _links: t.Optional(
      t.Object({
        first: t.Optional(
          t.Object({
            href: t.Optional(
              t.String({ example: 'https://api.nexmo.com/v0.2/users?order=desc&page_size=10' }),
            ),
          }),
        ),
        next: t.Optional(
          t.Object({
            href: t.Optional(
              t.String({
                example:
                  'https://api.nexmo.com/v0.2/users?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b829a650e69a39197bfd4c949f4243f60dc4babb696afa404d2f44e7775e32b967f2a1a0bb8fb259c0999ba5a4e501eaab55',
              }),
            ),
          }),
        ),
        prev: t.Optional(
          t.Object({
            href: t.Optional(
              t.String({
                example:
                  'https://api.nexmo.com/v0.2/users?order=desc&page_size=10&cursor=069626a3de11d2ec900dff5042197bd75f1ce41dafc3f2b2481eb9151086e59aae9dba3e3a8858dc355232d499c310fbfbec43923ff657c0de8d49ffed9f7edb',
              }),
            ),
          }),
        ),
        self: t.Optional(
          t.Object({
            href: t.Optional(
              t.String({
                example:
                  'https://api.nexmo.com/v0.2/users?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
              }),
            ),
          }),
        ),
      }),
    ),
    cursor: t.Optional(
      t.String({
        example:
          '88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
        description: 'Current cursor',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 10,
        description: 'The number of results returned on this page',
      }),
    ),
  }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
