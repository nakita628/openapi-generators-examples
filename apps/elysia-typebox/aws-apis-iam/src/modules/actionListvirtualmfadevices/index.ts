import { Elysia, t } from 'elysia'
import { ActionListvirtualmfadevicesModel } from './model'

export const actionListvirtualmfadevices = new Elysia()
  .get('/#Action=ListVirtualMFADevices', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListvirtualmfadevicesModel.GET_ListVirtualMFADevicesQuery,
    headers: ActionListvirtualmfadevicesModel.GET_ListVirtualMFADevicesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the virtual MFA devices defined in the Amazon Web Services account by assignment status. If you do not specify an assignment status, the operation returns a list of all virtual MFA devices. Assignment status can be <code>Assigned</code>, <code>Unassigned</code>, or <code>Any</code>.</p> <note> <p>IAM resource-listing operations return a subset of the available attributes for the resource. For example, this operation does not return tags, even though they are an attribute of the returned object. To view tag information for a virtual MFA device, see <a>ListMFADeviceTags</a>.</p> </note> <p>You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters.</p>',
      operationId: 'GET_ListVirtualMFADevices',
    },
  })
  .post('/#Action=ListVirtualMFADevices', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListvirtualmfadevicesModel.POST_ListVirtualMFADevicesQuery,
    headers: ActionListvirtualmfadevicesModel.POST_ListVirtualMFADevicesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the virtual MFA devices defined in the Amazon Web Services account by assignment status. If you do not specify an assignment status, the operation returns a list of all virtual MFA devices. Assignment status can be <code>Assigned</code>, <code>Unassigned</code>, or <code>Any</code>.</p> <note> <p>IAM resource-listing operations return a subset of the available attributes for the resource. For example, this operation does not return tags, even though they are an attribute of the returned object. To view tag information for a virtual MFA device, see <a>ListMFADeviceTags</a>.</p> </note> <p>You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters.</p>',
      operationId: 'POST_ListVirtualMFADevices',
    },
  })
