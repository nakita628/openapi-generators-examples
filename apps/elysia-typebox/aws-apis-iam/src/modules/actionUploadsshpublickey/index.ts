import { Elysia, t } from 'elysia'
import { ActionUploadsshpublickeyModel } from './model'

export const actionUploadsshpublickey = new Elysia()
  .get('/#Action=UploadSSHPublicKey', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUploadsshpublickeyModel.GET_UploadSSHPublicKeyQuery,
    headers: ActionUploadsshpublickeyModel.GET_UploadSSHPublicKeyHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Uploads an SSH public key and associates it with the specified IAM user.</p> <p>The SSH public key uploaded by this operation can be used only for authenticating the associated IAM user to an CodeCommit repository. For more information about using SSH keys to authenticate to an CodeCommit repository, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/setting-up-credentials-ssh.html">Set up CodeCommit for SSH connections</a> in the <i>CodeCommit User Guide</i>.</p>',
      operationId: 'GET_UploadSSHPublicKey',
    },
  })
  .post('/#Action=UploadSSHPublicKey', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUploadsshpublickeyModel.POST_UploadSSHPublicKeyQuery,
    headers: ActionUploadsshpublickeyModel.POST_UploadSSHPublicKeyHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Uploads an SSH public key and associates it with the specified IAM user.</p> <p>The SSH public key uploaded by this operation can be used only for authenticating the associated IAM user to an CodeCommit repository. For more information about using SSH keys to authenticate to an CodeCommit repository, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/setting-up-credentials-ssh.html">Set up CodeCommit for SSH connections</a> in the <i>CodeCommit User Guide</i>.</p>',
      operationId: 'POST_UploadSSHPublicKey',
    },
  })
