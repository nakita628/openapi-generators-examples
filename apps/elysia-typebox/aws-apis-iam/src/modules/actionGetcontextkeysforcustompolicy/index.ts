import { Elysia, t } from 'elysia'
import { ActionGetcontextkeysforcustompolicyModel } from './model'

export const actionGetcontextkeysforcustompolicy = new Elysia()
  .get('/#Action=GetContextKeysForCustomPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetcontextkeysforcustompolicyModel.GET_GetContextKeysForCustomPolicyQuery,
    headers: ActionGetcontextkeysforcustompolicyModel.GET_GetContextKeysForCustomPolicyHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Gets a list of all of the context keys referenced in the input policies. The policies are supplied as a list of one or more strings. To get the context keys from policies associated with an IAM user, group, or role, use <a>GetContextKeysForPrincipalPolicy</a>.</p> <p>Context keys are variables maintained by Amazon Web Services and its services that provide details about the context of an API query request. Context keys can be evaluated by testing against a value specified in an IAM policy. Use <code>GetContextKeysForCustomPolicy</code> to understand what key names and values you must supply when you call <a>SimulateCustomPolicy</a>. Note that all parameters are shown in unencoded form here for clarity but must be URL encoded to be included as a part of a real HTML request.</p>',
      operationId: 'GET_GetContextKeysForCustomPolicy',
    },
  })
  .post('/#Action=GetContextKeysForCustomPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetcontextkeysforcustompolicyModel.POST_GetContextKeysForCustomPolicyQuery,
    headers: ActionGetcontextkeysforcustompolicyModel.POST_GetContextKeysForCustomPolicyHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Gets a list of all of the context keys referenced in the input policies. The policies are supplied as a list of one or more strings. To get the context keys from policies associated with an IAM user, group, or role, use <a>GetContextKeysForPrincipalPolicy</a>.</p> <p>Context keys are variables maintained by Amazon Web Services and its services that provide details about the context of an API query request. Context keys can be evaluated by testing against a value specified in an IAM policy. Use <code>GetContextKeysForCustomPolicy</code> to understand what key names and values you must supply when you call <a>SimulateCustomPolicy</a>. Note that all parameters are shown in unencoded form here for clarity but must be URL encoded to be included as a part of a real HTML request.</p>',
      operationId: 'POST_GetContextKeysForCustomPolicy',
    },
  })
