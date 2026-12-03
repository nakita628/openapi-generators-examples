import { Elysia, t } from 'elysia'
import { ActionRemoverolefrominstanceprofileModel } from './model'

export const actionRemoverolefrominstanceprofile = new Elysia()
  .get('/#Action=RemoveRoleFromInstanceProfile', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRemoverolefrominstanceprofileModel.GET_RemoveRoleFromInstanceProfileQuery,
    headers: ActionRemoverolefrominstanceprofileModel.GET_RemoveRoleFromInstanceProfileHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Removes the specified IAM role from the specified EC2 instance profile.</p> <important> <p>Make sure that you do not have any Amazon EC2 instances running with the role you are about to remove from the instance profile. Removing a role from an instance profile that is associated with a running instance might break any applications running on the instance.</p> </important> <p> For more information about roles, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html">IAM roles</a> in the <i>IAM User Guide</i>. For more information about instance profiles, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2_instance-profiles.html">Using instance profiles</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'GET_RemoveRoleFromInstanceProfile',
    },
  })
  .post('/#Action=RemoveRoleFromInstanceProfile', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRemoverolefrominstanceprofileModel.POST_RemoveRoleFromInstanceProfileQuery,
    headers: ActionRemoverolefrominstanceprofileModel.POST_RemoveRoleFromInstanceProfileHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Removes the specified IAM role from the specified EC2 instance profile.</p> <important> <p>Make sure that you do not have any Amazon EC2 instances running with the role you are about to remove from the instance profile. Removing a role from an instance profile that is associated with a running instance might break any applications running on the instance.</p> </important> <p> For more information about roles, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html">IAM roles</a> in the <i>IAM User Guide</i>. For more information about instance profiles, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2_instance-profiles.html">Using instance profiles</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'POST_RemoveRoleFromInstanceProfile',
    },
  })
