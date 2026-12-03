import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribemanagedprefixlistsModel } from './model'

export const actionDescribemanagedprefixlists = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeManagedPrefixLists', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribemanagedprefixlistsModel.GET_DescribeManagedPrefixListsQuery,
    headers: ActionDescribemanagedprefixlistsModel.GET_DescribeManagedPrefixListsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes your managed prefix lists and any Amazon Web Services-managed prefix lists.</p> <p>To view the entries for your prefix list, use <a>GetManagedPrefixListEntries</a>.</p>',
      operationId: 'GET_DescribeManagedPrefixLists',
    },
  })
  .post('/#Action=DescribeManagedPrefixLists', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribemanagedprefixlistsModel.POST_DescribeManagedPrefixListsQuery,
    headers: ActionDescribemanagedprefixlistsModel.POST_DescribeManagedPrefixListsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes your managed prefix lists and any Amazon Web Services-managed prefix lists.</p> <p>To view the entries for your prefix list, use <a>GetManagedPrefixListEntries</a>.</p>',
      operationId: 'POST_DescribeManagedPrefixLists',
    },
  })
