import { t, type UnwrapSchema } from 'elysia'
import { GetAllAccountResponseSchema } from '../../components/schemas'

export const RootModel = {
  GetAllAccountsQuery: t.Object({
    provider: t.Optional(
      t.UnionEnum(['messenger', 'viber_service_msg', 'whatsapp'], { default: undefined }),
    ),
    page_number: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 1 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 20 })),
  }),
  GetAllAccountsResponse200: t.Object({
    _embedded: t.Optional(t.Array(GetAllAccountResponseSchema)),
    _links: t.Optional(
      t.Object({
        first: t.Optional(
          t.Object({
            href: t.Optional(
              t.String({
                example: 'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
              }),
            ),
          }),
        ),
        last: t.Optional(
          t.Object({
            href: t.Optional(
              t.String({
                example: 'https://api.nexmo.com/beta/chatapp-accounts?page_number=4&page_size=10',
              }),
            ),
          }),
        ),
        next: t.Optional(
          t.Object({
            href: t.Optional(
              t.String({
                example: 'https://api.nexmo.com/beta/chatapp-accounts?page_number=3&page_size=10',
              }),
            ),
          }),
        ),
        prev: t.Optional(
          t.Object({
            href: t.Optional(
              t.String({
                example: 'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
              }),
            ),
          }),
        ),
        self: t.Optional(
          t.Object({
            href: t.Optional(
              t.String({
                example: 'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
              }),
            ),
          }),
        ),
      }),
    ),
    page_number: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10 })),
  }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
