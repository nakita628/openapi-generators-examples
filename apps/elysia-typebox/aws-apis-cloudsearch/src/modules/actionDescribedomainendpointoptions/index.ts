import { Elysia, t } from 'elysia'
import { ActionDescribedomainendpointoptionsModel } from './model'

export const actionDescribedomainendpointoptions = new Elysia()
  .get('/#Action=DescribeDomainEndpointOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedomainendpointoptionsModel.GET_DescribeDomainEndpointOptionsQuery,
    headers: ActionDescribedomainendpointoptionsModel.GET_DescribeDomainEndpointOptionsHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns the domain\'s endpoint options, specifically whether all requests to the domain must arrive over HTTPS. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-domain-endpoint-options.html" target="_blank">Configuring Domain Endpoint Options</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'GET_DescribeDomainEndpointOptions',
    },
  })
  .post('/#Action=DescribeDomainEndpointOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedomainendpointoptionsModel.POST_DescribeDomainEndpointOptionsQuery,
    headers: ActionDescribedomainendpointoptionsModel.POST_DescribeDomainEndpointOptionsHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns the domain\'s endpoint options, specifically whether all requests to the domain must arrive over HTTPS. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-domain-endpoint-options.html" target="_blank">Configuring Domain Endpoint Options</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'POST_DescribeDomainEndpointOptions',
    },
  })
