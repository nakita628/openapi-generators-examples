import { Elysia, t } from 'elysia'
import { ActionCreateaccountaliasModel } from './model'

export const actionCreateaccountalias = new Elysia()
  .get('/#Action=CreateAccountAlias', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateaccountaliasModel.GET_CreateAccountAliasQuery,
    headers: ActionCreateaccountaliasModel.GET_CreateAccountAliasHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Creates an alias for your Amazon Web Services account. For information about using an Amazon Web Services account alias, see <a href="https://docs.aws.amazon.com/signin/latest/userguide/CreateAccountAlias.html">Creating, deleting, and listing an Amazon Web Services account alias</a> in the <i>Amazon Web Services Sign-In User Guide</i>.',
      operationId: 'GET_CreateAccountAlias',
    },
  })
  .post('/#Action=CreateAccountAlias', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateaccountaliasModel.POST_CreateAccountAliasQuery,
    headers: ActionCreateaccountaliasModel.POST_CreateAccountAliasHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Creates an alias for your Amazon Web Services account. For information about using an Amazon Web Services account alias, see <a href="https://docs.aws.amazon.com/signin/latest/userguide/CreateAccountAlias.html">Creating, deleting, and listing an Amazon Web Services account alias</a> in the <i>Amazon Web Services Sign-In User Guide</i>.',
      operationId: 'POST_CreateAccountAlias',
    },
  })
