import { Elysia, t } from 'elysia'
import { ActionDeletedomainModel } from './model'

export const actionDeletedomain = new Elysia()
  .get('/#Action=DeleteDomain', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionDeletedomainModel.GET_DeleteDomainQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: [],
      description:
        '<p> The <code>DeleteDomain</code> operation deletes a domain. Any items (and their attributes) in the domain are deleted as well. The <code>DeleteDomain</code> operation might take 10 or more seconds to complete. </p> <note> Running <code>DeleteDomain</code> on a domain that does not exist or running the function multiple times using the same domain name will not result in an error response. </note>',
      operationId: 'GET_DeleteDomain',
    },
  })
  .post('/#Action=DeleteDomain', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionDeletedomainModel.POST_DeleteDomainQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: [],
      description:
        '<p> The <code>DeleteDomain</code> operation deletes a domain. Any items (and their attributes) in the domain are deleted as well. The <code>DeleteDomain</code> operation might take 10 or more seconds to complete. </p> <note> Running <code>DeleteDomain</code> on a domain that does not exist or running the function multiple times using the same domain name will not result in an error response. </note>',
      operationId: 'POST_DeleteDomain',
    },
  })
