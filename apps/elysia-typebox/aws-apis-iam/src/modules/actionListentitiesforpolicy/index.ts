import { Elysia, t } from 'elysia'
import { ActionListentitiesforpolicyModel } from './model'

export const actionListentitiesforpolicy = new Elysia()
  .get('/#Action=ListEntitiesForPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListentitiesforpolicyModel.GET_ListEntitiesForPolicyQuery,
    headers: ActionListentitiesforpolicyModel.GET_ListEntitiesForPolicyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists all IAM users, groups, and roles that the specified managed policy is attached to.</p> <p>You can use the optional <code>EntityFilter</code> parameter to limit the results to a particular type of entity (users, groups, or roles). For example, to list only the roles that are attached to the specified policy, set <code>EntityFilter</code> to <code>Role</code>.</p> <p>You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters.</p>',
      operationId: 'GET_ListEntitiesForPolicy',
    },
  })
  .post('/#Action=ListEntitiesForPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListentitiesforpolicyModel.POST_ListEntitiesForPolicyQuery,
    headers: ActionListentitiesforpolicyModel.POST_ListEntitiesForPolicyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists all IAM users, groups, and roles that the specified managed policy is attached to.</p> <p>You can use the optional <code>EntityFilter</code> parameter to limit the results to a particular type of entity (users, groups, or roles). For example, to list only the roles that are attached to the specified policy, set <code>EntityFilter</code> to <code>Role</code>.</p> <p>You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters.</p>',
      operationId: 'POST_ListEntitiesForPolicy',
    },
  })
