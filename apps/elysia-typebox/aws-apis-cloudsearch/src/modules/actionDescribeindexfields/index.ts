import { Elysia, t } from 'elysia'
import { ActionDescribeindexfieldsModel } from './model'

export const actionDescribeindexfields = new Elysia()
  .get('/#Action=DescribeIndexFields', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeindexfieldsModel.GET_DescribeIndexFieldsQuery,
    headers: ActionDescribeindexfieldsModel.GET_DescribeIndexFieldsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Gets information about the index fields configured for the search domain. Can be limited to specific fields by name. By default, shows all fields and includes any pending changes to the configuration. Set the <code>Deployed</code> option to <code>true</code> to show the active configuration and exclude pending changes. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/getting-domain-info.html" target="_blank">Getting Domain Information</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'GET_DescribeIndexFields',
    },
  })
  .post('/#Action=DescribeIndexFields', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeindexfieldsModel.POST_DescribeIndexFieldsQuery,
    headers: ActionDescribeindexfieldsModel.POST_DescribeIndexFieldsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Gets information about the index fields configured for the search domain. Can be limited to specific fields by name. By default, shows all fields and includes any pending changes to the configuration. Set the <code>Deployed</code> option to <code>true</code> to show the active configuration and exclude pending changes. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/getting-domain-info.html" target="_blank">Getting Domain Information</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'POST_DescribeIndexFields',
    },
  })
