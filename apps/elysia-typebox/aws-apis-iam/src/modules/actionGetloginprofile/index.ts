import { Elysia, t } from 'elysia'
import { ActionGetloginprofileModel } from './model'

export const actionGetloginprofile = new Elysia()
  .get('/#Action=GetLoginProfile', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetloginprofileModel.GET_GetLoginProfileQuery,
    headers: ActionGetloginprofileModel.GET_GetLoginProfileHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the user name for the specified IAM user. A login profile is created when you create a password for the user to access the Amazon Web Services Management Console. If the user does not exist or does not have a password, the operation returns a 404 (<code>NoSuchEntity</code>) error.</p> <p>If you create an IAM user with access to the console, the <code>CreateDate</code> reflects the date you created the initial password for the user.</p> <p>If you create an IAM user with programmatic access, and then later add a password for the user to access the Amazon Web Services Management Console, the <code>CreateDate</code> reflects the initial password creation date. A user with programmatic access does not have a login profile unless you create a password for the user to access the Amazon Web Services Management Console.</p>',
      operationId: 'GET_GetLoginProfile',
    },
  })
  .post('/#Action=GetLoginProfile', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetloginprofileModel.POST_GetLoginProfileQuery,
    headers: ActionGetloginprofileModel.POST_GetLoginProfileHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the user name for the specified IAM user. A login profile is created when you create a password for the user to access the Amazon Web Services Management Console. If the user does not exist or does not have a password, the operation returns a 404 (<code>NoSuchEntity</code>) error.</p> <p>If you create an IAM user with access to the console, the <code>CreateDate</code> reflects the date you created the initial password for the user.</p> <p>If you create an IAM user with programmatic access, and then later add a password for the user to access the Amazon Web Services Management Console, the <code>CreateDate</code> reflects the initial password creation date. A user with programmatic access does not have a login profile unless you create a password for the user to access the Amazon Web Services Management Console.</p>',
      operationId: 'POST_GetLoginProfile',
    },
  })
