import { Elysia, t } from 'elysia'
import { ActionDeletesshpublickeyModel } from './model'

export const actionDeletesshpublickey = new Elysia()
  .get('/#Action=DeleteSSHPublicKey', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletesshpublickeyModel.GET_DeleteSSHPublicKeyQuery,
    headers: ActionDeletesshpublickeyModel.GET_DeleteSSHPublicKeyHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified SSH public key.</p> <p>The SSH public key deleted by this operation is used only for authenticating the associated IAM user to an CodeCommit repository. For more information about using SSH keys to authenticate to an CodeCommit repository, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/setting-up-credentials-ssh.html">Set up CodeCommit for SSH connections</a> in the <i>CodeCommit User Guide</i>.</p>',
      operationId: 'GET_DeleteSSHPublicKey',
    },
  })
  .post('/#Action=DeleteSSHPublicKey', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletesshpublickeyModel.POST_DeleteSSHPublicKeyQuery,
    headers: ActionDeletesshpublickeyModel.POST_DeleteSSHPublicKeyHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified SSH public key.</p> <p>The SSH public key deleted by this operation is used only for authenticating the associated IAM user to an CodeCommit repository. For more information about using SSH keys to authenticate to an CodeCommit repository, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/setting-up-credentials-ssh.html">Set up CodeCommit for SSH connections</a> in the <i>CodeCommit User Guide</i>.</p>',
      operationId: 'POST_DeleteSSHPublicKey',
    },
  })
