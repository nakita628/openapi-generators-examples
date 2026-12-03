import { Elysia, t } from 'elysia'
import { ActionCreateloginprofileModel } from './model'

export const actionCreateloginprofile = new Elysia()
  .get('/#Action=CreateLoginProfile', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateloginprofileModel.GET_CreateLoginProfileQuery,
    headers: ActionCreateloginprofileModel.GET_CreateLoginProfileHeaders,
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
        '<p>Creates a password for the specified IAM user. A password allows an IAM user to access Amazon Web Services services through the Amazon Web Services Management Console.</p> <p>You can use the CLI, the Amazon Web Services API, or the <b>Users</b> page in the IAM console to create a password for any IAM user. Use <a>ChangePassword</a> to update your own existing password in the <b>My Security Credentials</b> page in the Amazon Web Services Management Console.</p> <p>For more information about managing passwords, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_ManagingLogins.html">Managing passwords</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'GET_CreateLoginProfile',
    },
  })
  .post('/#Action=CreateLoginProfile', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateloginprofileModel.POST_CreateLoginProfileQuery,
    headers: ActionCreateloginprofileModel.POST_CreateLoginProfileHeaders,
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
        '<p>Creates a password for the specified IAM user. A password allows an IAM user to access Amazon Web Services services through the Amazon Web Services Management Console.</p> <p>You can use the CLI, the Amazon Web Services API, or the <b>Users</b> page in the IAM console to create a password for any IAM user. Use <a>ChangePassword</a> to update your own existing password in the <b>My Security Credentials</b> page in the Amazon Web Services Management Console.</p> <p>For more information about managing passwords, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_ManagingLogins.html">Managing passwords</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'POST_CreateLoginProfile',
    },
  })
