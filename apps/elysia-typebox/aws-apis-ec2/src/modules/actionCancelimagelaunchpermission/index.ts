import { Elysia, t } from 'elysia'
import { ActionCancelimagelaunchpermissionModel } from './model'

export const actionCancelimagelaunchpermission = new Elysia()
  .get('/#Action=CancelImageLaunchPermission', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCancelimagelaunchpermissionModel.GET_CancelImageLaunchPermissionQuery,
    headers: ActionCancelimagelaunchpermissionModel.GET_CancelImageLaunchPermissionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Removes your Amazon Web Services account from the launch permissions for the specified AMI. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/cancel-sharing-an-AMI.html"> Cancel having an AMI shared with your Amazon Web Services account</a> in the <i>Amazon EC2 User Guide</i>.',
      operationId: 'GET_CancelImageLaunchPermission',
    },
  })
  .post('/#Action=CancelImageLaunchPermission', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCancelimagelaunchpermissionModel.POST_CancelImageLaunchPermissionQuery,
    headers: ActionCancelimagelaunchpermissionModel.POST_CancelImageLaunchPermissionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Removes your Amazon Web Services account from the launch permissions for the specified AMI. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/cancel-sharing-an-AMI.html"> Cancel having an AMI shared with your Amazon Web Services account</a> in the <i>Amazon EC2 User Guide</i>.',
      operationId: 'POST_CancelImageLaunchPermission',
    },
  })
