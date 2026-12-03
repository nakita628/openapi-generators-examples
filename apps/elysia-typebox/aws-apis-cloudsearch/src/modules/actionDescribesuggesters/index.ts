import { Elysia, t } from 'elysia'
import { ActionDescribesuggestersModel } from './model'

export const actionDescribesuggesters = new Elysia()
  .get('/#Action=DescribeSuggesters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribesuggestersModel.GET_DescribeSuggestersQuery,
    headers: ActionDescribesuggestersModel.GET_DescribeSuggestersHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Gets the suggesters configured for a domain. A suggester enables you to display possible matches before users finish typing their queries. Can be limited to specific suggesters by name. By default, shows all suggesters and includes any pending changes to the configuration. Set the <code>Deployed</code> option to <code>true</code> to show the active configuration and exclude pending changes. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/getting-suggestions.html" target="_blank">Getting Search Suggestions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'GET_DescribeSuggesters',
    },
  })
  .post('/#Action=DescribeSuggesters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribesuggestersModel.POST_DescribeSuggestersQuery,
    headers: ActionDescribesuggestersModel.POST_DescribeSuggestersHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Gets the suggesters configured for a domain. A suggester enables you to display possible matches before users finish typing their queries. Can be limited to specific suggesters by name. By default, shows all suggesters and includes any pending changes to the configuration. Set the <code>Deployed</code> option to <code>true</code> to show the active configuration and exclude pending changes. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/getting-suggestions.html" target="_blank">Getting Search Suggestions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'POST_DescribeSuggesters',
    },
  })
