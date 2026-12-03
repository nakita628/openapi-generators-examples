import { Elysia, t } from 'elysia'
import { ActionListinstanceprofilesforroleModel } from './model'

export const actionListinstanceprofilesforrole = new Elysia()
  .get('/#Action=ListInstanceProfilesForRole', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListinstanceprofilesforroleModel.GET_ListInstanceProfilesForRoleQuery,
    headers: ActionListinstanceprofilesforroleModel.GET_ListInstanceProfilesForRoleHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the instance profiles that have the specified associated IAM role. If there are none, the operation returns an empty list. For more information about instance profiles, go to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2_instance-profiles.html">Using instance profiles</a> in the <i>IAM User Guide</i>.</p> <p>You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters.</p>',
      operationId: 'GET_ListInstanceProfilesForRole',
    },
  })
  .post('/#Action=ListInstanceProfilesForRole', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListinstanceprofilesforroleModel.POST_ListInstanceProfilesForRoleQuery,
    headers: ActionListinstanceprofilesforroleModel.POST_ListInstanceProfilesForRoleHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the instance profiles that have the specified associated IAM role. If there are none, the operation returns an empty list. For more information about instance profiles, go to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2_instance-profiles.html">Using instance profiles</a> in the <i>IAM User Guide</i>.</p> <p>You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters.</p>',
      operationId: 'POST_ListInstanceProfilesForRole',
    },
  })
