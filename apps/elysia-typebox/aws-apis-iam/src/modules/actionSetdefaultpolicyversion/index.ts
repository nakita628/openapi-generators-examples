import { Elysia, t } from 'elysia'
import { ActionSetdefaultpolicyversionModel } from './model'

export const actionSetdefaultpolicyversion = new Elysia()
  .get('/#Action=SetDefaultPolicyVersion', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetdefaultpolicyversionModel.GET_SetDefaultPolicyVersionQuery,
    headers: ActionSetdefaultpolicyversionModel.GET_SetDefaultPolicyVersionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Sets the specified version of the specified policy as the policy\'s default (operative) version.</p> <p>This operation affects all users, groups, and roles that the policy is attached to. To list the users, groups, and roles that the policy is attached to, use <a>ListEntitiesForPolicy</a>.</p> <p>For information about managed policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'GET_SetDefaultPolicyVersion',
    },
  })
  .post('/#Action=SetDefaultPolicyVersion', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetdefaultpolicyversionModel.POST_SetDefaultPolicyVersionQuery,
    headers: ActionSetdefaultpolicyversionModel.POST_SetDefaultPolicyVersionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Sets the specified version of the specified policy as the policy\'s default (operative) version.</p> <p>This operation affects all users, groups, and roles that the policy is attached to. To list the users, groups, and roles that the policy is attached to, use <a>ListEntitiesForPolicy</a>.</p> <p>For information about managed policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'POST_SetDefaultPolicyVersion',
    },
  })
