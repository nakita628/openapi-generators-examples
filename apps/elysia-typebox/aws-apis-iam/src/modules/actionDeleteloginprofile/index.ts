import { Elysia, t } from 'elysia'
import { ActionDeleteloginprofileModel } from './model'

export const actionDeleteloginprofile = new Elysia()
  .get('/#Action=DeleteLoginProfile', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteloginprofileModel.GET_DeleteLoginProfileQuery,
    headers: ActionDeleteloginprofileModel.GET_DeleteLoginProfileHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the password for the specified IAM user, For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_passwords_admin-change-user.html">Managing passwords for IAM users</a>.</p> <p>You can use the CLI, the Amazon Web Services API, or the <b>Users</b> page in the IAM console to delete a password for any IAM user. You can use <a>ChangePassword</a> to update, but not delete, your own password in the <b>My Security Credentials</b> page in the Amazon Web Services Management Console.</p> <important> <p>Deleting a user\'s password does not prevent a user from accessing Amazon Web Services through the command line interface or the API. To prevent all user access, you must also either make any access keys inactive or delete them. For more information about making keys inactive or deleting them, see <a>UpdateAccessKey</a> and <a>DeleteAccessKey</a>.</p> </important>',
      operationId: 'GET_DeleteLoginProfile',
    },
  })
  .post('/#Action=DeleteLoginProfile', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteloginprofileModel.POST_DeleteLoginProfileQuery,
    headers: ActionDeleteloginprofileModel.POST_DeleteLoginProfileHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the password for the specified IAM user, For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_passwords_admin-change-user.html">Managing passwords for IAM users</a>.</p> <p>You can use the CLI, the Amazon Web Services API, or the <b>Users</b> page in the IAM console to delete a password for any IAM user. You can use <a>ChangePassword</a> to update, but not delete, your own password in the <b>My Security Credentials</b> page in the Amazon Web Services Management Console.</p> <important> <p>Deleting a user\'s password does not prevent a user from accessing Amazon Web Services through the command line interface or the API. To prevent all user access, you must also either make any access keys inactive or delete them. For more information about making keys inactive or deleting them, see <a>UpdateAccessKey</a> and <a>DeleteAccessKey</a>.</p> </important>',
      operationId: 'POST_DeleteLoginProfile',
    },
  })
