import { Elysia, t } from 'elysia'
import { ActionDeleteaccountaliasModel } from './model'

export const actionDeleteaccountalias = new Elysia()
  .get('/#Action=DeleteAccountAlias', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteaccountaliasModel.GET_DeleteAccountAliasQuery,
    headers: ActionDeleteaccountaliasModel.GET_DeleteAccountAliasHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        ' Deletes the specified Amazon Web Services account alias. For information about using an Amazon Web Services account alias, see <a href="https://docs.aws.amazon.com/signin/latest/userguide/CreateAccountAlias.html">Creating, deleting, and listing an Amazon Web Services account alias</a> in the <i>Amazon Web Services Sign-In User Guide</i>.',
      operationId: 'GET_DeleteAccountAlias',
    },
  })
  .post('/#Action=DeleteAccountAlias', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteaccountaliasModel.POST_DeleteAccountAliasQuery,
    headers: ActionDeleteaccountaliasModel.POST_DeleteAccountAliasHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        ' Deletes the specified Amazon Web Services account alias. For information about using an Amazon Web Services account alias, see <a href="https://docs.aws.amazon.com/signin/latest/userguide/CreateAccountAlias.html">Creating, deleting, and listing an Amazon Web Services account alias</a> in the <i>Amazon Web Services Sign-In User Guide</i>.',
      operationId: 'POST_DeleteAccountAlias',
    },
  })
