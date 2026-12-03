import { Elysia, t } from 'elysia'
import { ActionDeleteinstanceprofileModel } from './model'

export const actionDeleteinstanceprofile = new Elysia()
  .get('/#Action=DeleteInstanceProfile', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteinstanceprofileModel.GET_DeleteInstanceProfileQuery,
    headers: ActionDeleteinstanceprofileModel.GET_DeleteInstanceProfileHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified instance profile. The instance profile must not have an associated role.</p> <important> <p>Make sure that you do not have any Amazon EC2 instances running with the instance profile you are about to delete. Deleting a role or instance profile that is associated with a running instance will break any applications running on the instance.</p> </important> <p>For more information about instance profiles, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2_instance-profiles.html">Using instance profiles</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'GET_DeleteInstanceProfile',
    },
  })
  .post('/#Action=DeleteInstanceProfile', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteinstanceprofileModel.POST_DeleteInstanceProfileQuery,
    headers: ActionDeleteinstanceprofileModel.POST_DeleteInstanceProfileHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified instance profile. The instance profile must not have an associated role.</p> <important> <p>Make sure that you do not have any Amazon EC2 instances running with the instance profile you are about to delete. Deleting a role or instance profile that is associated with a running instance will break any applications running on the instance.</p> </important> <p>For more information about instance profiles, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2_instance-profiles.html">Using instance profiles</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'POST_DeleteInstanceProfile',
    },
  })
