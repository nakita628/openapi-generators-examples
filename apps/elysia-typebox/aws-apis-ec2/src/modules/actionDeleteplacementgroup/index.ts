import { Elysia, t } from 'elysia'
import { ActionDeleteplacementgroupModel } from './model'

export const actionDeleteplacementgroup = new Elysia()
  .get('/#Action=DeletePlacementGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteplacementgroupModel.GET_DeletePlacementGroupQuery,
    headers: ActionDeleteplacementgroupModel.GET_DeletePlacementGroupHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified placement group. You must terminate all instances in the placement group before you can delete the placement group. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-groups.html">Placement groups</a> in the <i>Amazon EC2 User Guide</i>.',
      operationId: 'GET_DeletePlacementGroup',
    },
  })
  .post('/#Action=DeletePlacementGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteplacementgroupModel.POST_DeletePlacementGroupQuery,
    headers: ActionDeleteplacementgroupModel.POST_DeletePlacementGroupHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified placement group. You must terminate all instances in the placement group before you can delete the placement group. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-groups.html">Placement groups</a> in the <i>Amazon EC2 User Guide</i>.',
      operationId: 'POST_DeletePlacementGroup',
    },
  })
