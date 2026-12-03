import { Elysia } from 'elysia'
import {
  ClusterListEntrySchema,
  ClusterListEntryListSchema,
  ClusterStateSchema,
  InvalidNextTokenExceptionSchema,
  ListClustersRequestSchema,
  ListClustersResultSchema,
  ListLimitSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwsiesnowballjobmanagementserviceListclustersModel } from './model'

export const xAmzTargetAwsiesnowballjobmanagementserviceListclusters = new Elysia()
  .model({
    ClusterListEntry: ClusterListEntrySchema,
    ClusterListEntryList: ClusterListEntryListSchema,
    ClusterState: ClusterStateSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListClustersRequest: ListClustersRequestSchema,
    ListClustersResult: ListClustersResultSchema,
    ListLimit: ListLimitSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.ListClusters',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAwsiesnowballjobmanagementserviceListclustersModel.ListClustersQuery,
      headers: XAmzTargetAwsiesnowballjobmanagementserviceListclustersModel.ListClustersHeaders,
      body: 'ListClustersRequest',
      response: { 200: 'ListClustersResult', 480: 'InvalidNextTokenException' },
      detail: {
        tags: [],
        description:
          "Returns an array of <code>ClusterListEntry</code> objects of the specified length. Each <code>ClusterListEntry</code> object contains a cluster's state, a cluster's ID, and other important status information.",
        operationId: 'ListClusters',
      },
    },
  )
