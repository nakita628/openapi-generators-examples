import { Elysia, t } from 'elysia'
import {
  SnapshotAttributeToSortBySchema,
  SnapshotSortingEntitySchema,
  SortByOrderSchema,
} from '../../components/schemas'
import { ActionDescribeclustersnapshotsModel } from './model'

export const actionDescribeclustersnapshots = new Elysia()
  .model({
    SnapshotAttributeToSortBy: SnapshotAttributeToSortBySchema,
    SnapshotSortingEntity: SnapshotSortingEntitySchema,
    SortByOrder: SortByOrderSchema,
  })
  .get('/#Action=DescribeClusterSnapshots', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeclustersnapshotsModel.GET_DescribeClusterSnapshotsQuery,
    headers: ActionDescribeclustersnapshotsModel.GET_DescribeClusterSnapshotsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns one or more snapshot objects, which contain metadata about your cluster snapshots. By default, this operation returns information about all snapshots of all clusters that are owned by your Amazon Web Services account. No information is returned for snapshots owned by inactive Amazon Web Services accounts.</p> <p>If you specify both tag keys and tag values in the same request, Amazon Redshift returns all snapshots that match any combination of the specified keys and values. For example, if you have <code>owner</code> and <code>environment</code> for tag keys, and <code>admin</code> and <code>test</code> for tag values, all snapshots that have any combination of those values are returned. Only snapshots that you own are returned in the response; shared snapshots are not returned with the tag key and tag value request parameters.</p> <p>If both tag keys and values are omitted from the request, snapshots are returned regardless of whether they have tag keys or values associated with them.</p>',
      operationId: 'GET_DescribeClusterSnapshots',
    },
  })
  .post('/#Action=DescribeClusterSnapshots', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeclustersnapshotsModel.POST_DescribeClusterSnapshotsQuery,
    headers: ActionDescribeclustersnapshotsModel.POST_DescribeClusterSnapshotsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns one or more snapshot objects, which contain metadata about your cluster snapshots. By default, this operation returns information about all snapshots of all clusters that are owned by your Amazon Web Services account. No information is returned for snapshots owned by inactive Amazon Web Services accounts.</p> <p>If you specify both tag keys and tag values in the same request, Amazon Redshift returns all snapshots that match any combination of the specified keys and values. For example, if you have <code>owner</code> and <code>environment</code> for tag keys, and <code>admin</code> and <code>test</code> for tag values, all snapshots that have any combination of those values are returned. Only snapshots that you own are returned in the response; shared snapshots are not returned with the tag key and tag value request parameters.</p> <p>If both tag keys and values are omitted from the request, snapshots are returned regardless of whether they have tag keys or values associated with them.</p>',
      operationId: 'POST_DescribeClusterSnapshots',
    },
  })
