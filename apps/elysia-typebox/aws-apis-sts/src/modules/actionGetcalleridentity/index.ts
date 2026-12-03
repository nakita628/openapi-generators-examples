import { Elysia, t } from 'elysia'
import { ActionGetcalleridentityModel } from './model'

export const actionGetcalleridentity = new Elysia()
  .get('/#Action=GetCallerIdentity', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetcalleridentityModel.GET_GetCallerIdentityQuery,
    headers: ActionGetcalleridentityModel.GET_GetCallerIdentityHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns details about the IAM user or role whose credentials are used to call the operation.</p> <note> <p>No permissions are required to perform this operation. If an administrator attaches a policy to your identity that explicitly denies access to the <code>sts:GetCallerIdentity</code> action, you can still perform this operation. Permissions are not required because the same information is returned when access is denied. To view an example response, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/troubleshoot_general.html#troubleshoot_general_access-denied-delete-mfa">I Am Not Authorized to Perform: iam:DeleteVirtualMFADevice</a> in the <i>IAM User Guide</i>.</p> </note>',
      operationId: 'GET_GetCallerIdentity',
    },
  })
  .post('/#Action=GetCallerIdentity', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetcalleridentityModel.POST_GetCallerIdentityQuery,
    headers: ActionGetcalleridentityModel.POST_GetCallerIdentityHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns details about the IAM user or role whose credentials are used to call the operation.</p> <note> <p>No permissions are required to perform this operation. If an administrator attaches a policy to your identity that explicitly denies access to the <code>sts:GetCallerIdentity</code> action, you can still perform this operation. Permissions are not required because the same information is returned when access is denied. To view an example response, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/troubleshoot_general.html#troubleshoot_general_access-denied-delete-mfa">I Am Not Authorized to Perform: iam:DeleteVirtualMFADevice</a> in the <i>IAM User Guide</i>.</p> </note>',
      operationId: 'POST_GetCallerIdentity',
    },
  })
