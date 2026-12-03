import { Elysia, t } from 'elysia'
import { ActionDeletevolumeModel } from './model'

export const actionDeletevolume = new Elysia()
  .get('/#Action=DeleteVolume', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletevolumeModel.GET_DeleteVolumeQuery,
    headers: ActionDeletevolumeModel.GET_DeleteVolumeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified EBS volume. The volume must be in the <code>available</code> state (not attached to an instance).</p> <p>The volume can remain in the <code>deleting</code> state for several minutes.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-deleting-volume.html">Delete an Amazon EBS volume</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'GET_DeleteVolume',
    },
  })
  .post('/#Action=DeleteVolume', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletevolumeModel.POST_DeleteVolumeQuery,
    headers: ActionDeletevolumeModel.POST_DeleteVolumeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified EBS volume. The volume must be in the <code>available</code> state (not attached to an instance).</p> <p>The volume can remain in the <code>deleting</code> state for several minutes.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-deleting-volume.html">Delete an Amazon EBS volume</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'POST_DeleteVolume',
    },
  })
