import { Elysia, t } from 'elysia'
import { ActionReplacenetworkaclassociationModel } from './model'

export const actionReplacenetworkaclassociation = new Elysia()
  .get('/#Action=ReplaceNetworkAclAssociation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionReplacenetworkaclassociationModel.GET_ReplaceNetworkAclAssociationQuery,
    headers: ActionReplacenetworkaclassociationModel.GET_ReplaceNetworkAclAssociationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Changes which network ACL a subnet is associated with. By default when you create a subnet, it\'s automatically associated with the default network ACL. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_ACLs.html">Network ACLs</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p> <p>This is an idempotent operation.</p>',
      operationId: 'GET_ReplaceNetworkAclAssociation',
    },
  })
  .post('/#Action=ReplaceNetworkAclAssociation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionReplacenetworkaclassociationModel.POST_ReplaceNetworkAclAssociationQuery,
    headers: ActionReplacenetworkaclassociationModel.POST_ReplaceNetworkAclAssociationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Changes which network ACL a subnet is associated with. By default when you create a subnet, it\'s automatically associated with the default network ACL. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_ACLs.html">Network ACLs</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p> <p>This is an idempotent operation.</p>',
      operationId: 'POST_ReplaceNetworkAclAssociation',
    },
  })
