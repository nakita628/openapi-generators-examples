import { Elysia, t } from 'elysia'
import { ActionListmfadevicesModel } from './model'

export const actionListmfadevices = new Elysia()
  .get('/#Action=ListMFADevices', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListmfadevicesModel.GET_ListMFADevicesQuery,
    headers: ActionListmfadevicesModel.GET_ListMFADevicesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the MFA devices for an IAM user. If the request includes a IAM user name, then this operation lists all the MFA devices associated with the specified user. If you do not specify a user name, IAM determines the user name implicitly based on the Amazon Web Services access key ID signing the request for this operation.</p> <p>You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters.</p>',
      operationId: 'GET_ListMFADevices',
    },
  })
  .post('/#Action=ListMFADevices', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListmfadevicesModel.POST_ListMFADevicesQuery,
    headers: ActionListmfadevicesModel.POST_ListMFADevicesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the MFA devices for an IAM user. If the request includes a IAM user name, then this operation lists all the MFA devices associated with the specified user. If you do not specify a user name, IAM determines the user name implicitly based on the Amazon Web Services access key ID signing the request for this operation.</p> <p>You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters.</p>',
      operationId: 'POST_ListMFADevices',
    },
  })
