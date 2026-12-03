import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetAmazonDMSv20160101AddTagsToResourceKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.AddTagsToResource'] as const
}

export function getXAmzTargetAmazonDMSv20160101ApplyPendingMaintenanceActionKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.ApplyPendingMaintenanceAction'] as const
}

export function getXAmzTargetAmazonDMSv20160101BatchStartRecommendationsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.BatchStartRecommendations'] as const
}

export function getXAmzTargetAmazonDMSv20160101CancelReplicationTaskAssessmentRunKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.CancelReplicationTaskAssessmentRun'] as const
}

export function getXAmzTargetAmazonDMSv20160101CreateEndpointKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.CreateEndpoint'] as const
}

export function getXAmzTargetAmazonDMSv20160101CreateEventSubscriptionKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.CreateEventSubscription'] as const
}

export function getXAmzTargetAmazonDMSv20160101CreateFleetAdvisorCollectorKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.CreateFleetAdvisorCollector'] as const
}

export function getXAmzTargetAmazonDMSv20160101CreateReplicationInstanceKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationInstance'] as const
}

export function getXAmzTargetAmazonDMSv20160101CreateReplicationSubnetGroupKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationSubnetGroup'] as const
}

export function getXAmzTargetAmazonDMSv20160101CreateReplicationTaskKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationTask'] as const
}

export function getXAmzTargetAmazonDMSv20160101DeleteCertificateKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DeleteCertificate'] as const
}

export function getXAmzTargetAmazonDMSv20160101DeleteConnectionKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DeleteConnection'] as const
}

export function getXAmzTargetAmazonDMSv20160101DeleteEndpointKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DeleteEndpoint'] as const
}

export function getXAmzTargetAmazonDMSv20160101DeleteEventSubscriptionKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DeleteEventSubscription'] as const
}

export function getXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorCollectorKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorCollector'] as const
}

export function getXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorDatabasesKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorDatabases'] as const
}

export function getXAmzTargetAmazonDMSv20160101DeleteReplicationInstanceKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationInstance'] as const
}

export function getXAmzTargetAmazonDMSv20160101DeleteReplicationSubnetGroupKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationSubnetGroup'] as const
}

export function getXAmzTargetAmazonDMSv20160101DeleteReplicationTaskKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTask'] as const
}

export function getXAmzTargetAmazonDMSv20160101DeleteReplicationTaskAssessmentRunKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeAccountAttributesKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeAccountAttributes'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeApplicableIndividualAssessmentsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeApplicableIndividualAssessments'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeCertificatesKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeCertificates'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeConnectionsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeConnections'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeEndpointSettingsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointSettings'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeEndpointTypesKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointTypes'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeEndpointsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpoints'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeEventCategoriesKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeEventCategories'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeEventSubscriptionsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeEventSubscriptions'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeEventsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeEvents'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorCollectorsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorCollectors'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorDatabasesKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorDatabases'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorLsaAnalysisKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemaObjectSummaryKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemasKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemas'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeOrderableReplicationInstancesKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeOrderableReplicationInstances'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribePendingMaintenanceActionsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribePendingMaintenanceActions'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeRecommendationLimitationsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendationLimitations'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeRecommendationsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendations'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeRefreshSchemasStatusKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeRefreshSchemasStatus'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeReplicationInstanceTaskLogsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeReplicationInstancesKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstances'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeReplicationSubnetGroupsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationSubnetGroups'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentResultsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentRunsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeReplicationTaskIndividualAssessmentsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeReplicationTasksKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTasks'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeSchemasKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeSchemas'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeTableStatisticsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeTableStatistics'] as const
}

export function getXAmzTargetAmazonDMSv20160101ImportCertificateKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.ImportCertificate'] as const
}

export function getXAmzTargetAmazonDMSv20160101ListTagsForResourceKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.ListTagsForResource'] as const
}

export function getXAmzTargetAmazonDMSv20160101ModifyEndpointKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.ModifyEndpoint'] as const
}

export function getXAmzTargetAmazonDMSv20160101ModifyEventSubscriptionKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.ModifyEventSubscription'] as const
}

export function getXAmzTargetAmazonDMSv20160101ModifyReplicationInstanceKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationInstance'] as const
}

export function getXAmzTargetAmazonDMSv20160101ModifyReplicationSubnetGroupKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationSubnetGroup'] as const
}

export function getXAmzTargetAmazonDMSv20160101ModifyReplicationTaskKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationTask'] as const
}

export function getXAmzTargetAmazonDMSv20160101MoveReplicationTaskKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.MoveReplicationTask'] as const
}

export function getXAmzTargetAmazonDMSv20160101RebootReplicationInstanceKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.RebootReplicationInstance'] as const
}

export function getXAmzTargetAmazonDMSv20160101RefreshSchemasKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.RefreshSchemas'] as const
}

export function getXAmzTargetAmazonDMSv20160101ReloadTablesKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.ReloadTables'] as const
}

export function getXAmzTargetAmazonDMSv20160101RemoveTagsFromResourceKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.RemoveTagsFromResource'] as const
}

export function getXAmzTargetAmazonDMSv20160101RunFleetAdvisorLsaAnalysisKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis'] as const
}

export function getXAmzTargetAmazonDMSv20160101StartRecommendationsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.StartRecommendations'] as const
}

export function getXAmzTargetAmazonDMSv20160101StartReplicationTaskKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTask'] as const
}

export function getXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessment'] as const
}

export function getXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentRunKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessmentRun'] as const
}

export function getXAmzTargetAmazonDMSv20160101StopReplicationTaskKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.StopReplicationTask'] as const
}

export function getXAmzTargetAmazonDMSv20160101TestConnectionKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.TestConnection'] as const
}

export function getXAmzTargetAmazonDMSv20160101UpdateSubscriptionsToEventBridgeKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.UpdateSubscriptionsToEventBridge'] as const
}

export function getPostXAmzTargetAmazonDMSv20160101AddTagsToResourceKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.AddTagsToResource',
    '/#X-Amz-Target=AmazonDMSv20160101.AddTagsToResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101AddTagsToResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.AddTagsToResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.AddTagsToResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.AddTagsToResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.AddTagsToResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101AddTagsToResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.AddTagsToResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.AddTagsToResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.AddTagsToResource']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.AddTagsToResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.AddTagsToResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.AddTagsToResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101ApplyPendingMaintenanceActionKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.ApplyPendingMaintenanceAction',
    '/#X-Amz-Target=AmazonDMSv20160101.ApplyPendingMaintenanceAction',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101ApplyPendingMaintenanceAction<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ApplyPendingMaintenanceAction']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ApplyPendingMaintenanceAction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ApplyPendingMaintenanceAction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ApplyPendingMaintenanceAction']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101ApplyPendingMaintenanceActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ApplyPendingMaintenanceAction']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ApplyPendingMaintenanceAction']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ApplyPendingMaintenanceAction']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ApplyPendingMaintenanceAction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ApplyPendingMaintenanceAction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.ApplyPendingMaintenanceAction'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101BatchStartRecommendationsKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.BatchStartRecommendations',
    '/#X-Amz-Target=AmazonDMSv20160101.BatchStartRecommendations',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101BatchStartRecommendations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.BatchStartRecommendations']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.BatchStartRecommendations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.BatchStartRecommendations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.BatchStartRecommendations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101BatchStartRecommendationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.BatchStartRecommendations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.BatchStartRecommendations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.BatchStartRecommendations']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.BatchStartRecommendations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.BatchStartRecommendations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.BatchStartRecommendations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101CancelReplicationTaskAssessmentRunKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.CancelReplicationTaskAssessmentRun',
    '/#X-Amz-Target=AmazonDMSv20160101.CancelReplicationTaskAssessmentRun',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101CancelReplicationTaskAssessmentRun<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CancelReplicationTaskAssessmentRun']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CancelReplicationTaskAssessmentRun']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CancelReplicationTaskAssessmentRun']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CancelReplicationTaskAssessmentRun']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAmazonDMSv20160101CancelReplicationTaskAssessmentRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CancelReplicationTaskAssessmentRun']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CancelReplicationTaskAssessmentRun']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CancelReplicationTaskAssessmentRun']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CancelReplicationTaskAssessmentRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CancelReplicationTaskAssessmentRun']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.CancelReplicationTaskAssessmentRun'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101CreateEndpointKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.CreateEndpoint',
    '/#X-Amz-Target=AmazonDMSv20160101.CreateEndpoint',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101CreateEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateEndpoint']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateEndpoint']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateEndpoint']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateEndpoint']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101CreateEndpointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateEndpoint']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateEndpoint']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateEndpoint']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateEndpoint']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateEndpoint']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.CreateEndpoint'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101CreateEventSubscriptionKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.CreateEventSubscription',
    '/#X-Amz-Target=AmazonDMSv20160101.CreateEventSubscription',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101CreateEventSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateEventSubscription']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateEventSubscription']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateEventSubscription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateEventSubscription']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101CreateEventSubscriptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateEventSubscription']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateEventSubscription']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateEventSubscription']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateEventSubscription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateEventSubscription']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.CreateEventSubscription'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101CreateFleetAdvisorCollectorKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.CreateFleetAdvisorCollector',
    '/#X-Amz-Target=AmazonDMSv20160101.CreateFleetAdvisorCollector',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101CreateFleetAdvisorCollector<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateFleetAdvisorCollector']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateFleetAdvisorCollector']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateFleetAdvisorCollector']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateFleetAdvisorCollector']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101CreateFleetAdvisorCollectorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateFleetAdvisorCollector']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateFleetAdvisorCollector']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateFleetAdvisorCollector']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateFleetAdvisorCollector']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateFleetAdvisorCollector']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.CreateFleetAdvisorCollector'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101CreateReplicationInstanceKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.CreateReplicationInstance',
    '/#X-Amz-Target=AmazonDMSv20160101.CreateReplicationInstance',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101CreateReplicationInstance<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationInstance']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationInstance']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationInstance']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101CreateReplicationInstanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationInstance']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationInstance']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationInstance']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationInstance']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.CreateReplicationInstance'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101CreateReplicationSubnetGroupKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.CreateReplicationSubnetGroup',
    '/#X-Amz-Target=AmazonDMSv20160101.CreateReplicationSubnetGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101CreateReplicationSubnetGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationSubnetGroup']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationSubnetGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationSubnetGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationSubnetGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101CreateReplicationSubnetGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationSubnetGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationSubnetGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationSubnetGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationSubnetGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationSubnetGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.CreateReplicationSubnetGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101CreateReplicationTaskKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.CreateReplicationTask',
    '/#X-Amz-Target=AmazonDMSv20160101.CreateReplicationTask',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101CreateReplicationTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationTask']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationTask']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationTask']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101CreateReplicationTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationTask']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationTask']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationTask']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationTask']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.CreateReplicationTask'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DeleteCertificateKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DeleteCertificate',
    '/#X-Amz-Target=AmazonDMSv20160101.DeleteCertificate',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DeleteCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteCertificate']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteCertificate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteCertificate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101DeleteCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteCertificate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteCertificate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteCertificate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteCertificate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DeleteCertificate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DeleteConnectionKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DeleteConnection',
    '/#X-Amz-Target=AmazonDMSv20160101.DeleteConnection',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DeleteConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteConnection']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteConnection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteConnection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteConnection']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101DeleteConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteConnection']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteConnection']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteConnection']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteConnection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DeleteConnection'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DeleteEndpointKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DeleteEndpoint',
    '/#X-Amz-Target=AmazonDMSv20160101.DeleteEndpoint',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DeleteEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteEndpoint']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteEndpoint']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteEndpoint']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteEndpoint']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101DeleteEndpointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteEndpoint']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteEndpoint']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteEndpoint']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteEndpoint']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteEndpoint']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DeleteEndpoint'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DeleteEventSubscriptionKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DeleteEventSubscription',
    '/#X-Amz-Target=AmazonDMSv20160101.DeleteEventSubscription',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DeleteEventSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteEventSubscription']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteEventSubscription']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteEventSubscription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteEventSubscription']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101DeleteEventSubscriptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteEventSubscription']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteEventSubscription']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteEventSubscription']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteEventSubscription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteEventSubscription']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DeleteEventSubscription'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorCollectorKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorCollector',
    '/#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorCollector',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorCollector<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorCollector']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorCollector']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorCollector']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorCollector']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorCollectorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorCollector']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorCollector']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorCollector']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorCollector']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorCollector']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorCollector'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorDatabasesKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorDatabases',
    '/#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorDatabases',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorDatabases<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorDatabases']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorDatabases']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorDatabases']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorDatabases']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorDatabasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorDatabases']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorDatabases']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorDatabases']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorDatabases']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorDatabases']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorDatabases'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DeleteReplicationInstanceKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationInstance',
    '/#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationInstance',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DeleteReplicationInstance<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationInstance']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationInstance']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationInstance']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101DeleteReplicationInstanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationInstance']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationInstance']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationInstance']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationInstance']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationInstance'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DeleteReplicationSubnetGroupKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationSubnetGroup',
    '/#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationSubnetGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DeleteReplicationSubnetGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationSubnetGroup']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationSubnetGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationSubnetGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationSubnetGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101DeleteReplicationSubnetGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationSubnetGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationSubnetGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationSubnetGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationSubnetGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationSubnetGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationSubnetGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DeleteReplicationTaskKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTask',
    '/#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTask',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DeleteReplicationTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTask']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTask']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTask']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101DeleteReplicationTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTask']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTask']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTask']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTask']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTask'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DeleteReplicationTaskAssessmentRunKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun',
    '/#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DeleteReplicationTaskAssessmentRun<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAmazonDMSv20160101DeleteReplicationTaskAssessmentRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeAccountAttributesKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeAccountAttributes',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeAccountAttributes',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DescribeAccountAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeAccountAttributes']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeAccountAttributes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeAccountAttributes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeAccountAttributes']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101DescribeAccountAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeAccountAttributes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeAccountAttributes']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeAccountAttributes']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeAccountAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeAccountAttributes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DescribeAccountAttributes'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeApplicableIndividualAssessmentsKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeApplicableIndividualAssessments',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeApplicableIndividualAssessments',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DescribeApplicableIndividualAssessments<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeApplicableIndividualAssessments']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeApplicableIndividualAssessments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeApplicableIndividualAssessments']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeApplicableIndividualAssessments']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAmazonDMSv20160101DescribeApplicableIndividualAssessmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeApplicableIndividualAssessments']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeApplicableIndividualAssessments']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeApplicableIndividualAssessments']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeApplicableIndividualAssessments']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeApplicableIndividualAssessments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DescribeApplicableIndividualAssessments'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeCertificatesKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeCertificates',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeCertificates',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DescribeCertificates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeCertificates']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeCertificates']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeCertificates']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeCertificates']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101DescribeCertificatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeCertificates']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeCertificates']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeCertificates']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeCertificates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeCertificates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DescribeCertificates'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeConnectionsKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeConnections',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeConnections',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DescribeConnections<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeConnections']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeConnections']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeConnections']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeConnections']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101DescribeConnectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeConnections']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeConnections']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeConnections']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeConnections']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeConnections']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DescribeConnections'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeEndpointSettingsKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointSettings',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointSettings',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DescribeEndpointSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointSettings']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointSettings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointSettings']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101DescribeEndpointSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointSettings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointSettings']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointSettings']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointSettings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointSettings'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeEndpointTypesKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointTypes',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointTypes',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DescribeEndpointTypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointTypes']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointTypes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointTypes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointTypes']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101DescribeEndpointTypesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointTypes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointTypes']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointTypes']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointTypes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointTypes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointTypes'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeEndpointsKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeEndpoints',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeEndpoints',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DescribeEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpoints']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpoints']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpoints']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpoints']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101DescribeEndpointsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpoints']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpoints']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpoints']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpoints']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpoints']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DescribeEndpoints'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeEventCategoriesKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeEventCategories',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeEventCategories',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DescribeEventCategories<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEventCategories']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEventCategories']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEventCategories']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEventCategories']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101DescribeEventCategoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEventCategories']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEventCategories']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEventCategories']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEventCategories']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEventCategories']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DescribeEventCategories'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeEventSubscriptionsKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeEventSubscriptions',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeEventSubscriptions',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DescribeEventSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEventSubscriptions']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEventSubscriptions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEventSubscriptions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEventSubscriptions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101DescribeEventSubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEventSubscriptions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEventSubscriptions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEventSubscriptions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEventSubscriptions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEventSubscriptions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DescribeEventSubscriptions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeEventsKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeEvents',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeEvents',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DescribeEvents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEvents']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEvents']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEvents']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEvents']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101DescribeEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEvents']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEvents']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEvents']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEvents']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEvents']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DescribeEvents'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorCollectorsKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorCollectors',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorCollectors',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorCollectors<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorCollectors']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorCollectors']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorCollectors']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorCollectors']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorCollectorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorCollectors']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorCollectors']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorCollectors']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorCollectors']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorCollectors']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorCollectors'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorDatabasesKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorDatabases',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorDatabases',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorDatabases<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorDatabases']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorDatabases']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorDatabases']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorDatabases']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorDatabasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorDatabases']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorDatabases']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorDatabases']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorDatabases']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorDatabases']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorDatabases'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorLsaAnalysisKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorLsaAnalysis<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorLsaAnalysisKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemaObjectSummaryKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemaObjectSummary<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemaObjectSummaryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemasKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemas',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemas',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemas<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemas']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemas']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemas']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemas']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemas']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemas']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemas']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemas']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemas']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemas'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeOrderableReplicationInstancesKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeOrderableReplicationInstances',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeOrderableReplicationInstances',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DescribeOrderableReplicationInstances<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeOrderableReplicationInstances']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeOrderableReplicationInstances']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeOrderableReplicationInstances']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeOrderableReplicationInstances']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAmazonDMSv20160101DescribeOrderableReplicationInstancesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeOrderableReplicationInstances']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeOrderableReplicationInstances']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeOrderableReplicationInstances']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeOrderableReplicationInstances']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeOrderableReplicationInstances']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DescribeOrderableReplicationInstances'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DescribePendingMaintenanceActionsKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribePendingMaintenanceActions',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribePendingMaintenanceActions',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DescribePendingMaintenanceActions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribePendingMaintenanceActions']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribePendingMaintenanceActions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribePendingMaintenanceActions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribePendingMaintenanceActions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAmazonDMSv20160101DescribePendingMaintenanceActionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribePendingMaintenanceActions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribePendingMaintenanceActions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribePendingMaintenanceActions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribePendingMaintenanceActions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribePendingMaintenanceActions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DescribePendingMaintenanceActions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeRecommendationLimitationsKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendationLimitations',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendationLimitations',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DescribeRecommendationLimitations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendationLimitations']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendationLimitations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendationLimitations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendationLimitations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAmazonDMSv20160101DescribeRecommendationLimitationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendationLimitations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendationLimitations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendationLimitations']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendationLimitations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendationLimitations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendationLimitations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeRecommendationsKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendations',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendations',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DescribeRecommendations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendations']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101DescribeRecommendationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendations']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeRefreshSchemasStatusKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeRefreshSchemasStatus',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeRefreshSchemasStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DescribeRefreshSchemasStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRefreshSchemasStatus']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRefreshSchemasStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRefreshSchemasStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRefreshSchemasStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101DescribeRefreshSchemasStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRefreshSchemasStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRefreshSchemasStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRefreshSchemasStatus']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRefreshSchemasStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRefreshSchemasStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DescribeRefreshSchemasStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeReplicationInstanceTaskLogsKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DescribeReplicationInstanceTaskLogs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAmazonDMSv20160101DescribeReplicationInstanceTaskLogsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeReplicationInstancesKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstances',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstances',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DescribeReplicationInstances<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstances']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstances']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstances']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstances']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101DescribeReplicationInstancesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstances']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstances']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstances']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstances']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstances']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstances'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeReplicationSubnetGroupsKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationSubnetGroups',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationSubnetGroups',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DescribeReplicationSubnetGroups<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationSubnetGroups']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationSubnetGroups']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationSubnetGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationSubnetGroups']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAmazonDMSv20160101DescribeReplicationSubnetGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationSubnetGroups']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationSubnetGroups']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationSubnetGroups']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationSubnetGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationSubnetGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationSubnetGroups'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentResultsKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentResults<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentResultsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentRunsKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentRuns<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentRunsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeReplicationTaskIndividualAssessmentsKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DescribeReplicationTaskIndividualAssessments<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetAmazonDMSv20160101DescribeReplicationTaskIndividualAssessmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeReplicationTasksKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTasks',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTasks',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DescribeReplicationTasks<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTasks']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTasks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTasks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTasks']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101DescribeReplicationTasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTasks']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTasks']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTasks']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTasks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTasks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTasks'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeSchemasKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeSchemas',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeSchemas',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DescribeSchemas<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeSchemas']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeSchemas']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeSchemas']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeSchemas']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101DescribeSchemasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeSchemas']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeSchemas']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeSchemas']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeSchemas']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeSchemas']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DescribeSchemas'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeTableStatisticsKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeTableStatistics',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeTableStatistics',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101DescribeTableStatistics<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeTableStatistics']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeTableStatistics']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeTableStatistics']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeTableStatistics']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101DescribeTableStatisticsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeTableStatistics']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeTableStatistics']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeTableStatistics']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeTableStatistics']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeTableStatistics']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.DescribeTableStatistics'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101ImportCertificateKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.ImportCertificate',
    '/#X-Amz-Target=AmazonDMSv20160101.ImportCertificate',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101ImportCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.ImportCertificate']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.ImportCertificate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ImportCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ImportCertificate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101ImportCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.ImportCertificate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ImportCertificate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ImportCertificate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ImportCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ImportCertificate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.ImportCertificate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101ListTagsForResourceKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.ListTagsForResource',
    '/#X-Amz-Target=AmazonDMSv20160101.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.ListTagsForResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101ListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ListTagsForResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ListTagsForResource']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101ModifyEndpointKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.ModifyEndpoint',
    '/#X-Amz-Target=AmazonDMSv20160101.ModifyEndpoint',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101ModifyEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyEndpoint']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyEndpoint']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyEndpoint']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyEndpoint']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101ModifyEndpointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyEndpoint']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyEndpoint']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyEndpoint']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyEndpoint']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyEndpoint']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.ModifyEndpoint'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101ModifyEventSubscriptionKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.ModifyEventSubscription',
    '/#X-Amz-Target=AmazonDMSv20160101.ModifyEventSubscription',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101ModifyEventSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyEventSubscription']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyEventSubscription']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyEventSubscription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyEventSubscription']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101ModifyEventSubscriptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyEventSubscription']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyEventSubscription']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyEventSubscription']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyEventSubscription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyEventSubscription']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.ModifyEventSubscription'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101ModifyReplicationInstanceKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationInstance',
    '/#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationInstance',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101ModifyReplicationInstance<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationInstance']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationInstance']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationInstance']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101ModifyReplicationInstanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationInstance']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationInstance']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationInstance']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationInstance']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationInstance'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101ModifyReplicationSubnetGroupKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationSubnetGroup',
    '/#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationSubnetGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101ModifyReplicationSubnetGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationSubnetGroup']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationSubnetGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationSubnetGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationSubnetGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101ModifyReplicationSubnetGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationSubnetGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationSubnetGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationSubnetGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationSubnetGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationSubnetGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationSubnetGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101ModifyReplicationTaskKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationTask',
    '/#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationTask',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101ModifyReplicationTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationTask']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationTask']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationTask']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101ModifyReplicationTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationTask']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationTask']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationTask']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationTask']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationTask'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101MoveReplicationTaskKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.MoveReplicationTask',
    '/#X-Amz-Target=AmazonDMSv20160101.MoveReplicationTask',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101MoveReplicationTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.MoveReplicationTask']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.MoveReplicationTask']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.MoveReplicationTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.MoveReplicationTask']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101MoveReplicationTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.MoveReplicationTask']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.MoveReplicationTask']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.MoveReplicationTask']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.MoveReplicationTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.MoveReplicationTask']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.MoveReplicationTask'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101RebootReplicationInstanceKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.RebootReplicationInstance',
    '/#X-Amz-Target=AmazonDMSv20160101.RebootReplicationInstance',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101RebootReplicationInstance<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RebootReplicationInstance']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RebootReplicationInstance']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RebootReplicationInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RebootReplicationInstance']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101RebootReplicationInstanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RebootReplicationInstance']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RebootReplicationInstance']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RebootReplicationInstance']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RebootReplicationInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RebootReplicationInstance']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.RebootReplicationInstance'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101RefreshSchemasKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.RefreshSchemas',
    '/#X-Amz-Target=AmazonDMSv20160101.RefreshSchemas',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101RefreshSchemas<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.RefreshSchemas']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.RefreshSchemas']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RefreshSchemas']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RefreshSchemas']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101RefreshSchemasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.RefreshSchemas']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RefreshSchemas']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RefreshSchemas']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RefreshSchemas']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RefreshSchemas']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.RefreshSchemas'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101ReloadTablesKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.ReloadTables',
    '/#X-Amz-Target=AmazonDMSv20160101.ReloadTables',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101ReloadTables<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.ReloadTables']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.ReloadTables']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.ReloadTables']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ReloadTables']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101ReloadTablesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.ReloadTables']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ReloadTables']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ReloadTables']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ReloadTables']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ReloadTables']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonDMSv20160101.ReloadTables'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101RemoveTagsFromResourceKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.RemoveTagsFromResource',
    '/#X-Amz-Target=AmazonDMSv20160101.RemoveTagsFromResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101RemoveTagsFromResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.RemoveTagsFromResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RemoveTagsFromResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RemoveTagsFromResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RemoveTagsFromResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101RemoveTagsFromResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RemoveTagsFromResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RemoveTagsFromResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RemoveTagsFromResource']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RemoveTagsFromResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RemoveTagsFromResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.RemoveTagsFromResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101RunFleetAdvisorLsaAnalysisKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis',
    '/#X-Amz-Target=AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101RunFleetAdvisorLsaAnalysis<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101RunFleetAdvisorLsaAnalysisKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101StartRecommendationsKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.StartRecommendations',
    '/#X-Amz-Target=AmazonDMSv20160101.StartRecommendations',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101StartRecommendations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartRecommendations']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartRecommendations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartRecommendations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartRecommendations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101StartRecommendationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartRecommendations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartRecommendations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartRecommendations']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartRecommendations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartRecommendations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.StartRecommendations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101StartReplicationTaskKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.StartReplicationTask',
    '/#X-Amz-Target=AmazonDMSv20160101.StartReplicationTask',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101StartReplicationTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTask']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTask']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTask']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101StartReplicationTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTask']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTask']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTask']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTask']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.StartReplicationTask'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessment',
    '/#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessment',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessment<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessment']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessment']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessment']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessment']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessment']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessment']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessment']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessment'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentRunKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessmentRun',
    '/#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessmentRun',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentRun<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessmentRun']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessmentRun']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessmentRun']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessmentRun']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessmentRun']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessmentRun']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessmentRun']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessmentRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessmentRun']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessmentRun'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101StopReplicationTaskKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.StopReplicationTask',
    '/#X-Amz-Target=AmazonDMSv20160101.StopReplicationTask',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101StopReplicationTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.StopReplicationTask']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.StopReplicationTask']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StopReplicationTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StopReplicationTask']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101StopReplicationTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StopReplicationTask']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StopReplicationTask']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StopReplicationTask']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StopReplicationTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StopReplicationTask']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.StopReplicationTask'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101TestConnectionKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.TestConnection',
    '/#X-Amz-Target=AmazonDMSv20160101.TestConnection',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101TestConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.TestConnection']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.TestConnection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.TestConnection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.TestConnection']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDMSv20160101TestConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.TestConnection']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.TestConnection']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.TestConnection']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.TestConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.TestConnection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.TestConnection'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDMSv20160101UpdateSubscriptionsToEventBridgeKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.UpdateSubscriptionsToEventBridge',
    '/#X-Amz-Target=AmazonDMSv20160101.UpdateSubscriptionsToEventBridge',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDMSv20160101UpdateSubscriptionsToEventBridge<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.UpdateSubscriptionsToEventBridge']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.UpdateSubscriptionsToEventBridge']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.UpdateSubscriptionsToEventBridge']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.UpdateSubscriptionsToEventBridge']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAmazonDMSv20160101UpdateSubscriptionsToEventBridgeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonDMSv20160101.UpdateSubscriptionsToEventBridge']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.UpdateSubscriptionsToEventBridge']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.UpdateSubscriptionsToEventBridge']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.UpdateSubscriptionsToEventBridge']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.UpdateSubscriptionsToEventBridge']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDMSv20160101.UpdateSubscriptionsToEventBridge'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
