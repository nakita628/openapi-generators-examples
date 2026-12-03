import { Elysia, t } from 'elysia'
import { ActionGetinstanceprofileModel } from './model'

export const actionGetinstanceprofile = new Elysia()
  .get('/#Action=GetInstanceProfile', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetinstanceprofileModel.GET_GetInstanceProfileQuery,
    headers: ActionGetinstanceprofileModel.GET_GetInstanceProfileHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        ' Retrieves information about the specified instance profile, including the instance profile\'s path, GUID, ARN, and role. For more information about instance profiles, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2_instance-profiles.html">Using instance profiles</a> in the <i>IAM User Guide</i>.',
      operationId: 'GET_GetInstanceProfile',
    },
  })
  .post('/#Action=GetInstanceProfile', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetinstanceprofileModel.POST_GetInstanceProfileQuery,
    headers: ActionGetinstanceprofileModel.POST_GetInstanceProfileHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        ' Retrieves information about the specified instance profile, including the instance profile\'s path, GUID, ARN, and role. For more information about instance profiles, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2_instance-profiles.html">Using instance profiles</a> in the <i>IAM User Guide</i>.',
      operationId: 'POST_GetInstanceProfile',
    },
  })
