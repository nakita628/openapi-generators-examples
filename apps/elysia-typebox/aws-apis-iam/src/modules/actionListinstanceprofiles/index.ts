import { Elysia, t } from 'elysia'
import { ActionListinstanceprofilesModel } from './model'

export const actionListinstanceprofiles = new Elysia()
  .get('/#Action=ListInstanceProfiles', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListinstanceprofilesModel.GET_ListInstanceProfilesQuery,
    headers: ActionListinstanceprofilesModel.GET_ListInstanceProfilesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the instance profiles that have the specified path prefix. If there are none, the operation returns an empty list. For more information about instance profiles, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2_instance-profiles.html">Using instance profiles</a> in the <i>IAM User Guide</i>.</p> <note> <p>IAM resource-listing operations return a subset of the available attributes for the resource. For example, this operation does not return tags, even though they are an attribute of the returned object. To view all of the information for an instance profile, see <a>GetInstanceProfile</a>.</p> </note> <p>You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters.</p>',
      operationId: 'GET_ListInstanceProfiles',
    },
  })
  .post('/#Action=ListInstanceProfiles', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListinstanceprofilesModel.POST_ListInstanceProfilesQuery,
    headers: ActionListinstanceprofilesModel.POST_ListInstanceProfilesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the instance profiles that have the specified path prefix. If there are none, the operation returns an empty list. For more information about instance profiles, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2_instance-profiles.html">Using instance profiles</a> in the <i>IAM User Guide</i>.</p> <note> <p>IAM resource-listing operations return a subset of the available attributes for the resource. For example, this operation does not return tags, even though they are an attribute of the returned object. To view all of the information for an instance profile, see <a>GetInstanceProfile</a>.</p> </note> <p>You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters.</p>',
      operationId: 'POST_ListInstanceProfiles',
    },
  })
