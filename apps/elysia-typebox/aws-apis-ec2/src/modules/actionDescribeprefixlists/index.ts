import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribeprefixlistsModel } from './model'

export const actionDescribeprefixlists = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribePrefixLists', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeprefixlistsModel.GET_DescribePrefixListsQuery,
    headers: ActionDescribeprefixlistsModel.GET_DescribePrefixListsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes available Amazon Web Services services in a prefix list format, which includes the prefix list name and prefix list ID of the service and the IP address range for the service.</p> <p>We recommend that you use <a>DescribeManagedPrefixLists</a> instead.</p>',
      operationId: 'GET_DescribePrefixLists',
    },
  })
  .post('/#Action=DescribePrefixLists', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeprefixlistsModel.POST_DescribePrefixListsQuery,
    headers: ActionDescribeprefixlistsModel.POST_DescribePrefixListsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes available Amazon Web Services services in a prefix list format, which includes the prefix list name and prefix list ID of the service and the IP address range for the service.</p> <p>We recommend that you use <a>DescribeManagedPrefixLists</a> instead.</p>',
      operationId: 'POST_DescribePrefixLists',
    },
  })
