import { Elysia, t } from 'elysia'
import { ActionListstacksetsModel } from './model'

export const actionListstacksets = new Elysia()
  .get('/#Action=ListStackSets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListstacksetsModel.GET_ListStackSetsQuery,
    headers: ActionListstacksetsModel.GET_ListStackSetsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Returns summary information about stack sets that are associated with the user.</p> <ul> <li> <p>[Self-managed permissions] If you set the <code>CallAs</code> parameter to <code>SELF</code> while signed in to your Amazon Web Services account, <code>ListStackSets</code> returns all self-managed stack sets in your Amazon Web Services account.</p> </li> <li> <p>[Service-managed permissions] If you set the <code>CallAs</code> parameter to <code>SELF</code> while signed in to the organization's management account, <code>ListStackSets</code> returns all stack sets in the management account.</p> </li> <li> <p>[Service-managed permissions] If you set the <code>CallAs</code> parameter to <code>DELEGATED_ADMIN</code> while signed in to your member account, <code>ListStackSets</code> returns all stack sets with service-managed permissions in the management account.</p> </li> </ul>",
      operationId: 'GET_ListStackSets',
    },
  })
  .post('/#Action=ListStackSets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListstacksetsModel.POST_ListStackSetsQuery,
    headers: ActionListstacksetsModel.POST_ListStackSetsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Returns summary information about stack sets that are associated with the user.</p> <ul> <li> <p>[Self-managed permissions] If you set the <code>CallAs</code> parameter to <code>SELF</code> while signed in to your Amazon Web Services account, <code>ListStackSets</code> returns all self-managed stack sets in your Amazon Web Services account.</p> </li> <li> <p>[Service-managed permissions] If you set the <code>CallAs</code> parameter to <code>SELF</code> while signed in to the organization's management account, <code>ListStackSets</code> returns all stack sets in the management account.</p> </li> <li> <p>[Service-managed permissions] If you set the <code>CallAs</code> parameter to <code>DELEGATED_ADMIN</code> while signed in to your member account, <code>ListStackSets</code> returns all stack sets with service-managed permissions in the management account.</p> </li> </ul>",
      operationId: 'POST_ListStackSets',
    },
  })
