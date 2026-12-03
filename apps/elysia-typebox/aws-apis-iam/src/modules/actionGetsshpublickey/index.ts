import { Elysia, t } from 'elysia'
import { ActionGetsshpublickeyModel } from './model'

export const actionGetsshpublickey = new Elysia()
  .get('/#Action=GetSSHPublicKey', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetsshpublickeyModel.GET_GetSSHPublicKeyQuery,
    headers: ActionGetsshpublickeyModel.GET_GetSSHPublicKeyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the specified SSH public key, including metadata about the key.</p> <p>The SSH public key retrieved by this operation is used only for authenticating the associated IAM user to an CodeCommit repository. For more information about using SSH keys to authenticate to an CodeCommit repository, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/setting-up-credentials-ssh.html">Set up CodeCommit for SSH connections</a> in the <i>CodeCommit User Guide</i>.</p>',
      operationId: 'GET_GetSSHPublicKey',
    },
  })
  .post('/#Action=GetSSHPublicKey', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetsshpublickeyModel.POST_GetSSHPublicKeyQuery,
    headers: ActionGetsshpublickeyModel.POST_GetSSHPublicKeyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the specified SSH public key, including metadata about the key.</p> <p>The SSH public key retrieved by this operation is used only for authenticating the associated IAM user to an CodeCommit repository. For more information about using SSH keys to authenticate to an CodeCommit repository, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/setting-up-credentials-ssh.html">Set up CodeCommit for SSH connections</a> in the <i>CodeCommit User Guide</i>.</p>',
      operationId: 'POST_GetSSHPublicKey',
    },
  })
