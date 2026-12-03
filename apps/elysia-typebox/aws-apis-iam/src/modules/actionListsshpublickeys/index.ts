import { Elysia, t } from 'elysia'
import { ActionListsshpublickeysModel } from './model'

export const actionListsshpublickeys = new Elysia()
  .get('/#Action=ListSSHPublicKeys', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListsshpublickeysModel.GET_ListSSHPublicKeysQuery,
    headers: ActionListsshpublickeysModel.GET_ListSSHPublicKeysHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns information about the SSH public keys associated with the specified IAM user. If none exists, the operation returns an empty list.</p> <p>The SSH public keys returned by this operation are used only for authenticating the IAM user to an CodeCommit repository. For more information about using SSH keys to authenticate to an CodeCommit repository, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/setting-up-credentials-ssh.html">Set up CodeCommit for SSH connections</a> in the <i>CodeCommit User Guide</i>.</p> <p>Although each user is limited to a small number of keys, you can still paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters.</p>',
      operationId: 'GET_ListSSHPublicKeys',
    },
  })
  .post('/#Action=ListSSHPublicKeys', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListsshpublickeysModel.POST_ListSSHPublicKeysQuery,
    headers: ActionListsshpublickeysModel.POST_ListSSHPublicKeysHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns information about the SSH public keys associated with the specified IAM user. If none exists, the operation returns an empty list.</p> <p>The SSH public keys returned by this operation are used only for authenticating the IAM user to an CodeCommit repository. For more information about using SSH keys to authenticate to an CodeCommit repository, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/setting-up-credentials-ssh.html">Set up CodeCommit for SSH connections</a> in the <i>CodeCommit User Guide</i>.</p> <p>Although each user is limited to a small number of keys, you can still paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters.</p>',
      operationId: 'POST_ListSSHPublicKeys',
    },
  })
