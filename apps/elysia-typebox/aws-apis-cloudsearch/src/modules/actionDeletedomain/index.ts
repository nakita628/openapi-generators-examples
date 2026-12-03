import { Elysia, t } from 'elysia'
import { ActionDeletedomainModel } from './model'

export const actionDeletedomain = new Elysia()
  .get('/#Action=DeleteDomain', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletedomainModel.GET_DeleteDomainQuery,
    headers: ActionDeletedomainModel.GET_DeleteDomainHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Permanently deletes a search domain and all of its data. Once a domain has been deleted, it cannot be recovered. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/deleting-domains.html" target="_blank">Deleting a Search Domain</a> in the <i>Amazon CloudSearch Developer Guide</i>. ',
      operationId: 'GET_DeleteDomain',
    },
  })
  .post('/#Action=DeleteDomain', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletedomainModel.POST_DeleteDomainQuery,
    headers: ActionDeletedomainModel.POST_DeleteDomainHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Permanently deletes a search domain and all of its data. Once a domain has been deleted, it cannot be recovered. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/deleting-domains.html" target="_blank">Deleting a Search Domain</a> in the <i>Amazon CloudSearch Developer Guide</i>. ',
      operationId: 'POST_DeleteDomain',
    },
  })
