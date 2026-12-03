import { t, type UnwrapSchema } from 'elysia'
import { MessagingUrlDomainSchema, PaginationMetaSchema } from '../../components/schemas'

export const MessagingUrlDomainsModel = {
  listMessagingUrlDomainsQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
  }),
  listMessagingUrlDomainsResponse200: t.Object(
    { data: t.Optional(t.Array(MessagingUrlDomainSchema)), meta: t.Optional(PaginationMetaSchema) },
    { title: 'List Messaging Profile Url Domains Response' },
  ),
} as const

export type MessagingUrlDomainsModel = {
  [k in keyof typeof MessagingUrlDomainsModel]: UnwrapSchema<(typeof MessagingUrlDomainsModel)[k]>
}
