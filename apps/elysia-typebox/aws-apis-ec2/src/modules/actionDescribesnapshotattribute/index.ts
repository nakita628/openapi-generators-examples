import { Elysia, t } from 'elysia'
import { ActionDescribesnapshotattributeModel } from './model'

export const actionDescribesnapshotattribute = new Elysia()
  .get('/#Action=DescribeSnapshotAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribesnapshotattributeModel.GET_DescribeSnapshotAttributeQuery,
    headers: ActionDescribesnapshotattributeModel.GET_DescribeSnapshotAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the specified attribute of the specified snapshot. You can specify only one attribute at a time.</p> <p>For more information about EBS snapshots, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSSnapshots.html">Amazon EBS snapshots</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'GET_DescribeSnapshotAttribute',
    },
  })
  .post('/#Action=DescribeSnapshotAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribesnapshotattributeModel.POST_DescribeSnapshotAttributeQuery,
    headers: ActionDescribesnapshotattributeModel.POST_DescribeSnapshotAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the specified attribute of the specified snapshot. You can specify only one attribute at a time.</p> <p>For more information about EBS snapshots, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSSnapshots.html">Amazon EBS snapshots</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'POST_DescribeSnapshotAttribute',
    },
  })
