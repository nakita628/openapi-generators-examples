import { Elysia, t } from 'elysia'
import { IntegerSchema } from '../../components/schemas'
import { ActionReplacenetworkaclentryModel } from './model'

export const actionReplacenetworkaclentry = new Elysia()
  .model({ Integer: IntegerSchema })
  .get('/#Action=ReplaceNetworkAclEntry', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionReplacenetworkaclentryModel.GET_ReplaceNetworkAclEntryQuery,
    headers: ActionReplacenetworkaclentryModel.GET_ReplaceNetworkAclEntryHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Replaces an entry (rule) in a network ACL. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_ACLs.html">Network ACLs</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
      operationId: 'GET_ReplaceNetworkAclEntry',
    },
  })
  .post('/#Action=ReplaceNetworkAclEntry', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionReplacenetworkaclentryModel.POST_ReplaceNetworkAclEntryQuery,
    headers: ActionReplacenetworkaclentryModel.POST_ReplaceNetworkAclEntryHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Replaces an entry (rule) in a network ACL. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_ACLs.html">Network ACLs</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
      operationId: 'POST_ReplaceNetworkAclEntry',
    },
  })
