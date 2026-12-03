import { Elysia, t } from 'elysia'
import { ActionResetsnapshotattributeModel } from './model'

export const actionResetsnapshotattribute = new Elysia()
  .get('/#Action=ResetSnapshotAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionResetsnapshotattributeModel.GET_ResetSnapshotAttributeQuery,
    headers: ActionResetsnapshotattributeModel.GET_ResetSnapshotAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Resets permission settings for the specified snapshot.</p> <p>For more information about modifying snapshot permissions, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-modifying-snapshot-permissions.html">Share a snapshot</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'GET_ResetSnapshotAttribute',
    },
  })
  .post('/#Action=ResetSnapshotAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionResetsnapshotattributeModel.POST_ResetSnapshotAttributeQuery,
    headers: ActionResetsnapshotattributeModel.POST_ResetSnapshotAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Resets permission settings for the specified snapshot.</p> <p>For more information about modifying snapshot permissions, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-modifying-snapshot-permissions.html">Share a snapshot</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'POST_ResetSnapshotAttribute',
    },
  })
