import { Elysia, t } from 'elysia'
import { ActionCreatedomainModel } from './model'

export const actionCreatedomain = new Elysia()
  .get('/#Action=CreateDomain', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatedomainModel.GET_CreateDomainQuery,
    headers: ActionCreatedomainModel.GET_CreateDomainHeaders,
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
        'Creates a new search domain. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/creating-domains.html" target="_blank">Creating a Search Domain</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'GET_CreateDomain',
    },
  })
  .post('/#Action=CreateDomain', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatedomainModel.POST_CreateDomainQuery,
    headers: ActionCreatedomainModel.POST_CreateDomainHeaders,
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
        'Creates a new search domain. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/creating-domains.html" target="_blank">Creating a Search Domain</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'POST_CreateDomain',
    },
  })
