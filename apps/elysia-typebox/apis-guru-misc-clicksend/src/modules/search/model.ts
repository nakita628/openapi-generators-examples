import { t, type UnwrapSchema } from 'elysia'

export const SearchModel = { SearchContactsListsParams: t.Object({ q: t.String() }) } as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
