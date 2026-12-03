import { Elysia, t } from 'elysia'
import { ActionGetcontextkeysforprincipalpolicyModel } from './model'

export const actionGetcontextkeysforprincipalpolicy = new Elysia()
  .get('/#Action=GetContextKeysForPrincipalPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetcontextkeysforprincipalpolicyModel.GET_GetContextKeysForPrincipalPolicyQuery,
    headers:
      ActionGetcontextkeysforprincipalpolicyModel.GET_GetContextKeysForPrincipalPolicyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Gets a list of all of the context keys referenced in all the IAM policies that are attached to the specified IAM entity. The entity can be an IAM user, group, or role. If you specify a user, then the request also includes all of the policies attached to groups that the user is a member of.</p> <p>You can optionally include a list of one or more additional policies, specified as strings. If you want to include <i>only</i> a list of policies by string, use <a>GetContextKeysForCustomPolicy</a> instead.</p> <p> <b>Note:</b> This operation discloses information about the permissions granted to other users. If you do not want users to see other user's permissions, then consider allowing them to use <a>GetContextKeysForCustomPolicy</a> instead.</p> <p>Context keys are variables maintained by Amazon Web Services and its services that provide details about the context of an API query request. Context keys can be evaluated by testing against a value in an IAM policy. Use <a>GetContextKeysForPrincipalPolicy</a> to understand what key names and values you must supply when you call <a>SimulatePrincipalPolicy</a>.</p>",
      operationId: 'GET_GetContextKeysForPrincipalPolicy',
    },
  })
  .post('/#Action=GetContextKeysForPrincipalPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetcontextkeysforprincipalpolicyModel.POST_GetContextKeysForPrincipalPolicyQuery,
    headers:
      ActionGetcontextkeysforprincipalpolicyModel.POST_GetContextKeysForPrincipalPolicyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Gets a list of all of the context keys referenced in all the IAM policies that are attached to the specified IAM entity. The entity can be an IAM user, group, or role. If you specify a user, then the request also includes all of the policies attached to groups that the user is a member of.</p> <p>You can optionally include a list of one or more additional policies, specified as strings. If you want to include <i>only</i> a list of policies by string, use <a>GetContextKeysForCustomPolicy</a> instead.</p> <p> <b>Note:</b> This operation discloses information about the permissions granted to other users. If you do not want users to see other user's permissions, then consider allowing them to use <a>GetContextKeysForCustomPolicy</a> instead.</p> <p>Context keys are variables maintained by Amazon Web Services and its services that provide details about the context of an API query request. Context keys can be evaluated by testing against a value in an IAM policy. Use <a>GetContextKeysForPrincipalPolicy</a> to understand what key names and values you must supply when you call <a>SimulatePrincipalPolicy</a>.</p>",
      operationId: 'POST_GetContextKeysForPrincipalPolicy',
    },
  })
