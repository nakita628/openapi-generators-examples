import { Elysia, t } from 'elysia'
import { ActionUpdateloginprofileModel } from './model'

export const actionUpdateloginprofile = new Elysia()
  .get('/#Action=UpdateLoginProfile', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdateloginprofileModel.GET_UpdateLoginProfileQuery,
    headers: ActionUpdateloginprofileModel.GET_UpdateLoginProfileHeaders,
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
        '<p>Changes the password for the specified IAM user. You can use the CLI, the Amazon Web Services API, or the <b>Users</b> page in the IAM console to change the password for any IAM user. Use <a>ChangePassword</a> to change your own password in the <b>My Security Credentials</b> page in the Amazon Web Services Management Console.</p> <p>For more information about modifying passwords, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_ManagingLogins.html">Managing passwords</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'GET_UpdateLoginProfile',
    },
  })
  .post('/#Action=UpdateLoginProfile', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdateloginprofileModel.POST_UpdateLoginProfileQuery,
    headers: ActionUpdateloginprofileModel.POST_UpdateLoginProfileHeaders,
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
        '<p>Changes the password for the specified IAM user. You can use the CLI, the Amazon Web Services API, or the <b>Users</b> page in the IAM console to change the password for any IAM user. Use <a>ChangePassword</a> to change your own password in the <b>My Security Credentials</b> page in the Amazon Web Services Management Console.</p> <p>For more information about modifying passwords, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_ManagingLogins.html">Managing passwords</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'POST_UpdateLoginProfile',
    },
  })
