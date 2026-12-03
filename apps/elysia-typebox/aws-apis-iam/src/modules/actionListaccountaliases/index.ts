import { Elysia, t } from 'elysia'
import { ActionListaccountaliasesModel } from './model'

export const actionListaccountaliases = new Elysia()
  .get('/#Action=ListAccountAliases', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListaccountaliasesModel.GET_ListAccountAliasesQuery,
    headers: ActionListaccountaliasesModel.GET_ListAccountAliasesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Lists the account alias associated with the Amazon Web Services account (Note: you can have only one). For information about using an Amazon Web Services account alias, see <a href="https://docs.aws.amazon.com/signin/latest/userguide/CreateAccountAlias.html">Creating, deleting, and listing an Amazon Web Services account alias</a> in the <i>Amazon Web Services Sign-In User Guide</i>.',
      operationId: 'GET_ListAccountAliases',
    },
  })
  .post('/#Action=ListAccountAliases', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListaccountaliasesModel.POST_ListAccountAliasesQuery,
    headers: ActionListaccountaliasesModel.POST_ListAccountAliasesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Lists the account alias associated with the Amazon Web Services account (Note: you can have only one). For information about using an Amazon Web Services account alias, see <a href="https://docs.aws.amazon.com/signin/latest/userguide/CreateAccountAlias.html">Creating, deleting, and listing an Amazon Web Services account alias</a> in the <i>Amazon Web Services Sign-In User Guide</i>.',
      operationId: 'POST_ListAccountAliases',
    },
  })
