import { Elysia, t } from 'elysia'
import { TagSchema, TagKeyTypeSchema, TagValueTypeSchema } from '../../components/schemas'
import { ActionCreatepolicyModel } from './model'

export const actionCreatepolicy = new Elysia()
  .model({ Tag: TagSchema, TagKeyType: TagKeyTypeSchema, TagValueType: TagValueTypeSchema })
  .get('/#Action=CreatePolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatepolicyModel.GET_CreatePolicyQuery,
    headers: ActionCreatepolicyModel.GET_CreatePolicyHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new managed policy for your Amazon Web Services account.</p> <p>This operation creates a policy version with a version identifier of <code>v1</code> and sets v1 as the policy\'s default version. For more information about policy versions, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-versions.html">Versioning for managed policies</a> in the <i>IAM User Guide</i>.</p> <p>As a best practice, you can validate your IAM policies. To learn more, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_policy-validator.html">Validating IAM policies</a> in the <i>IAM User Guide</i>.</p> <p>For more information about managed policies in general, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'GET_CreatePolicy',
    },
  })
  .post('/#Action=CreatePolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatepolicyModel.POST_CreatePolicyQuery,
    headers: ActionCreatepolicyModel.POST_CreatePolicyHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new managed policy for your Amazon Web Services account.</p> <p>This operation creates a policy version with a version identifier of <code>v1</code> and sets v1 as the policy\'s default version. For more information about policy versions, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-versions.html">Versioning for managed policies</a> in the <i>IAM User Guide</i>.</p> <p>As a best practice, you can validate your IAM policies. To learn more, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_policy-validator.html">Validating IAM policies</a> in the <i>IAM User Guide</i>.</p> <p>For more information about managed policies in general, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'POST_CreatePolicy',
    },
  })
