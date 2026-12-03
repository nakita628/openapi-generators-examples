import { Elysia, t } from 'elysia'
import { ActionDescribedomainsModel } from './model'

export const actionDescribedomains = new Elysia()
  .get('/#Action=DescribeDomains', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedomainsModel.GET_DescribeDomainsQuery,
    headers: ActionDescribedomainsModel.GET_DescribeDomainsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Gets information about the search domains owned by this account. Can be limited to specific domains. Shows all domains by default. To get the number of searchable documents in a domain, use the console or submit a <code>matchall</code> request to your domain\'s search endpoint: <code>q=matchall&amp;amp;q.parser=structured&amp;amp;size=0</code>. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/getting-domain-info.html" target="_blank">Getting Information about a Search Domain</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'GET_DescribeDomains',
    },
  })
  .post('/#Action=DescribeDomains', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedomainsModel.POST_DescribeDomainsQuery,
    headers: ActionDescribedomainsModel.POST_DescribeDomainsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Gets information about the search domains owned by this account. Can be limited to specific domains. Shows all domains by default. To get the number of searchable documents in a domain, use the console or submit a <code>matchall</code> request to your domain\'s search endpoint: <code>q=matchall&amp;amp;q.parser=structured&amp;amp;size=0</code>. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/getting-domain-info.html" target="_blank">Getting Information about a Search Domain</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'POST_DescribeDomains',
    },
  })
